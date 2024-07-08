import { useToast } from '@/components/ui/use-toast';
import { CUSTOM_ERROR_MESSAGE } from '@/constants/messages';
import { useBlur } from '@/providers/blur-provider';
import { usePreprocessing } from '@/providers/preprocessing-provider';
import { createDrawingImage } from '@/utils/blur';
import { getImageDimensions } from '@/utils/images';
import { convertUrlToFile } from '@/utils/preprocessing';

type ServiceMethod = (
  image: File,
  mask: File,
  name: string,
  type: string,
  blurDegree: number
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
  const { stageRef, blurDegree } = useBlur();
  const { stages, activeStage, metadata, updateIsPending, updateStage, isPending, updateMetadata } = usePreprocessing();
  const { imageType, imageName, imageWidth, imageHeight } = metadata || {};
  const { preprocessingImage, postprocessingImage, confirmed } = stages[activeStage] || {};

  const processImageHandler = async () => {
    if (isPending || postprocessingImage) return;

    updateIsPending(true);

    try {
      const blurImage = createDrawingImage(stageRef.current, imageWidth!, imageHeight!);
      const [image, mask] = await Promise.all([
        convertUrlToFile(preprocessingImage!, imageName!, imageType!),
        convertUrlToFile(blurImage, imageName!, imageType!),
      ]);

      if (!image || !mask) {
        throw new Error('File conversion failed');
      }

      const results = await serviceMethod(image, mask, imageName!, imageType!, +blurDegree);
      const imageUrl = results.data;

      if (!results.success || !imageUrl) {
        throw new Error(results.message || 'Image processing failed');
      }

      getImageDimensions(imageUrl, (width, height) => {
        updateMetadata({ postImageHeight: height, postImageWidth: width });
        updateStage(activeStage, { postprocessingImage: imageUrl });
        updateIsPending(false);
      });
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
