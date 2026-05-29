import libre from "libreoffice-convert";

export async function convertPptToPdf(buffer) {
  return new Promise((resolve, reject) => {
    libre.convert(buffer, ".pdf", undefined, (err, done) => {
      if (err) {
        return reject(err);
      }

      resolve(done);
    });
  });
}