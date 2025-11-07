import ImageKit from 'imagekit';

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

export const uploadImage = async (file, fileName, folder) => {
    try {
        const response = await imagekit.upload({
            file: file,
            fileName: fileName,
            folder: folder
        });
        return response;
    } catch (error) {
        console.error('ImageKit upload error:', error);
        throw error;
    }
};

export const getImageUrl = (filePath, transformations = []) => {
    return imagekit.url({
        path: filePath,
        transformation: transformations
    });
};

export default imagekit;