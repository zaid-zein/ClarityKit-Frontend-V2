import { useToast } from '@/components/ui/use-toast';
import { CUSTOM_ERROR_MESSAGE } from '@/constants/messages';
import { usePreprocessing } from '@/providers/preprocessing-provider';
import { getImageDimensions } from '@/utils/images';
import { convertUrlToFile } from '@/utils/preprocessing';

type ServiceMethod = (
  image: File,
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

export const useImageProcessing = (serviceMethod: ServiceMethod) => {
  const { toast } = useToast();
  const { stages, activeStage, metadata, updateIsPending, updateStage, isPending, updateMetadata } = usePreprocessing();
  const { imageType, imageName } = metadata || {};
  const { preprocessingImage, postprocessingImage, confirmed } = stages[activeStage] || {};

  const processImageHandler = async () => {
    if (isPending) return;

    updateIsPending(true);

    try {
      const file = await convertUrlToFile(preprocessingImage!, imageName!, imageType!);

      if (!file) {
        throw new Error('File conversion failed');
      }

      const results = await serviceMethod(file, imageName!, imageType!);

      if (!results.success || !results.data) {
        throw new Error(results.message || 'Image processing failed');
      }

      const imageUrl = results.data;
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
