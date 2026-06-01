const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const {
  uploadAsset,
  getAssets,
  downloadAsset,
} = require("../controllers/assetController");

router.post(
  "/upload",
  upload.single("file"),
  uploadAsset
);

router.get("/", getAssets);

router.get(
  "/download/:id",
  downloadAsset
);

module.exports = router;