const Asset = require("../models/Asset");
const path = require("path");

exports.uploadAsset = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const asset = await Asset.create({
      filename: req.file.filename,
      originalName: req.file.originalname,
      fileType: req.file.mimetype,
      size: req.file.size,
      path: req.file.path,
      tags: req.body.tags
        ? req.body.tags.split(",")
        : [],
    });

    res.status(201).json({
      success: true,
      message: "File uploaded successfully",
      data: asset,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAssets = async (req, res) => {

  try {

    const { type, date } = req.query;

    const filter = {};

    if (type) {

      filter.fileType = {
        $regex: type,
        $options: "i"
      };
    }

    if (date) {

      const start =
        new Date(date);

      const end =
        new Date(date);

      end.setDate(
        end.getDate() + 1
      );

      filter.uploadDate = {
        $gte: start,
        $lt: end
      };
    }

    const assets =
      await Asset.find(filter)
      .sort({
        uploadDate: -1
      });

    res.json({
      success: true,
      data: assets
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.downloadAsset = async (req, res) => {
  try {
    const asset = await Asset.findById(
      req.params.id
    );

    if (!asset) {
      return res.status(404).json({
        message: "Asset not found",
      });
    }

    res.download(
      path.resolve(asset.path),
      asset.originalName
    );
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};