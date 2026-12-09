const cloudinary = require("cloudinary").v2;

async function uploadFile(files) {
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder: "test_2",
          allowed_formats: [
            "bmp",
            "jpg",
            "mp4",
            "png",
            "pdf",
            "svg",
            "webm",
            "webp",
          ],
        },
        (error, data) => {
          if (error) {
            return reject(error);
          }
          return resolve(data);
        },
      )
      .end(files.buffer);
  });
}

const uploadMultipleFiles = (files) => {
  return Promise.all(files.map((file) => uploadFile(file)));
};

module.exports = uploadMultipleFiles;
