import { useToast } from '@/components/ui/use-toast';
import { CUSTOM_ERROR_MESSAGE } from '@/constants/messages';
import { useBlur } from '@/providers/blur-provider';
import { usePreprocessing } from '@/providers/preprocessing-provider-v2';
import { createDrawingImage } from '@/utils/blur';
import { convertUrlToFile } from '@/utils/preprocessing';

type ServiceMethod = (
  image: File,
  mask: File,
  name: string,
  type: string
) => Promise<
  | {
      success: boolean;
      data: string;
      message?: undefined;
    }
  | {
      success: boolean;
      message: string;
      data?: undefined;
    }
>;

export const useBlurImageProcessing = (serviceMethod: ServiceMethod) => {
  const { toast } = useToast();
  const { stageRef } = useBlur();
  const { stages, activeStage, metadata, updateIsPending, updateStage, isPending } = usePreprocessing();
  const { imageType, imageName } = metadata || {};
  const { preprocessingImage, postprocessingImage, confirmed } = stages[activeStage] || {};

  const processImageHandler = async () => {
    if (isPending || postprocessingImage) return;

    updateIsPending(true);

    try {
      const blurImage = createDrawingImage(stageRef.current);
      const [image, mask] = await Promise.all([
        convertUrlToFile(preprocessingImage!, imageName, imageType),
        convertUrlToFile(blurImage, imageName, imageType),
      ]);

      if (!image || !mask) {
        throw new Error('File conversion failed');
      }

      const results = await serviceMethod(image, mask, imageName, imageType);

      if (!results.success) {
        throw new Error(results.message || 'Image processing failed');
      }

      const imageUrl = results.data;
      updateStage(activeStage, { postprocessingImage: imageUrl });
      updateIsPending(false);
    } catch (error) {
      console.error('Something went wrong!', error);
      updateIsPending(false);
      toast({ title: 'Something went wrong!', description: CUSTOM_ERROR_MESSAGE, variant: 'destructive' });
    }
  };

  return {
    postprocessingImage,
    preprocessingImage,
    isPending,
    processImageHandler,
    confirmed,
  };
};
