import { useToast } from '@/components/ui/use-toast';
import { CUSTOM_ERROR_MESSAGE } from '@/constants/messages';
import { useBlur } from '@/providers/blur-provider';
import { usePreprocessing } from '@/providers/preprocessing-provider';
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
  const { exportDrawingImage } = useBlur();
  const { toast } = useToast();
  const { preprocessImage, postprocessImage, imageName, imageType, update, isPending } = usePreprocessing();

  const processImageHandler = async () => {
    if (isPending || postprocessImage) return;

    update({ isPending: true });

    try {
      const blurImage = exportDrawingImage();
      const [image, mask] = await Promise.all([
        convertUrlToFile(preprocessImage, imageName, imageType),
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
      update({ postprocessImage: imageUrl, isPending: false });
    } catch (error) {
      console.error('Something went wrong!', error);
      update({ isPending: false });
      toast({ title: 'Something went wrong!', description: CUSTOM_ERROR_MESSAGE, variant: 'destructive' });
    }
  };

  return {
    preprocessImage,
    postprocessImage,
    isPending,
    processImageHandler,
  };
};
