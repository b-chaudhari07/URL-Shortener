import {
  createUrl,
  getAllUrls,
  getUrlDetails,
  editUrl,
  deleteUrlByCode,
} from "../Service/url.services.js";

// Create short URL
export function createShortUrl(req, res) {
  try {
    const { url } = req.body;
    const result = createUrl(url);
    const shortUrl = `${req.protocol}://${req.get("host")}/${result.shortCode}`;

    return res.status(201).json({
      success: true,
      data: {
        ...result,
        shortUrl,
      },
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

// Get all URLs
export function getAllUrl(req, res) {
  try {
    const urls = getAllUrls();

    return res.status(200).json({
      success: true,
      count: urls.length,
      data: urls,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

// Get URL details
export function getDetailsOf(req, res) {
  try {
    const { shortcode } = req.params;
    const result = getUrlDetails(shortcode);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Short URL not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

// Edit URL
export function editShortUrl(req, res) {
  try {
    const { shortcode } = req.params;
    const { url } = req.body;

    const result = editUrl(shortcode, url);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "URL not found or already mapped",
      });
    }

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

// Delete URL
export function deleteShortUrl(req, res) {
  try {
    const { shortcode } = req.params;
    const deleted = deleteUrlByCode(shortcode);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Short URL not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Short URL deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
