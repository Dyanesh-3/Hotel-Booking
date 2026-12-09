import multer from "multer";

const upload = multer({
    storage: multer.diskStorage({}),
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 4,
    },
    fileFilter: (req, file, callback) => {
        const allowedMimeTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

        if (allowedMimeTypes.has(file.mimetype)) {
            callback(null, true);
            return;
        }

        callback(new Error("Only JPEG, PNG, and WebP images are allowed."));
    },
});

export default upload;
