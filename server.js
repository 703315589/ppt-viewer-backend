import express from "express";
import dotenv from "dotenv";
import { getFileFromS3 } from "./services/s3Service.js";
import { convertPptToPdf } from "./services/convertService.js";

dotenv.config();

const app = express();

app.get("/api/view-ppt", async (req, res) => {
  try {
    const fileKey = req.query.key;

    if (!fileKey) {
      return res.status(400).json({
        error: "Missing S3 file key"
      });
    }

    console.log("Fetching file from S3:", fileKey);

    // Read PPT/PPTX from S3
    const pptBuffer = await getFileFromS3(fileKey);

    console.log("Converting PPT to PDF...");

    // Convert to PDF
    const pdfBuffer = await convertPptToPdf(pptBuffer);

    console.log("Conversion complete");

    // Stream PDF
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "inline");

    res.send(pdfBuffer);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to process PPT"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});