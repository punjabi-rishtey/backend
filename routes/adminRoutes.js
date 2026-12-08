const express = require("express");
const multer = require("multer");

const {
  registerAdmin,
  loginAdmin,
  getAdminDashboard,
  getUsersByStatus,
  approveUser,
  blockUser,
  editUser,
  updateUserPreferencesByAdmin,
  addUserFromAdmin,
  getUserRegistrationsPerMonth,
  getUserStatusCounts,
  getAllUsers,
  getAllInquiries,
  replyToInquiry,
  closeInquiry,
  getUserById,
  getAllSubscriptions,
  approveSubscriptionPayment,
  rejectSubscriptionPayment,
  getUserStatus,
  deleteUser,
  restoreUser,
  changeUserPasswordByAdmin,
  uploadQR,
  getQR,
  uploadUserProfilePictures,
  deleteUserProfilePicture,
  moveUserToPending,
  clearUserContentFlag,
} = require("../controllers/adminController");
const {
  updateAstrologyDetails,
} = require("../controllers/astrologyController");
const {
  updateEducationDetails,
} = require("../controllers/educationController");
const {
  updateProfessionDetails,
} = require("../controllers/professionController");
const { updateFamilyDetails } = require("../controllers/familyController");
const { updateUserProfile } = require("../controllers/userController"); // Adjust the path as needed

const adminAuth = require("../middleware/adminAuthMiddleware"); // ✅ Import middleware
const { authAttemptLimiter } = require("../middleware/rateLimitMiddleware");
const profilePhotoUpload = require("../middleware/profilePhotoUploadMiddleware");

const router = express.Router();

router.post("/register", adminAuth, registerAdmin);

router.post("/login", authAttemptLimiter, loginAdmin);

router.get("/dashboard", adminAuth, getAdminDashboard);

router.get("/users/:status", adminAuth, getUsersByStatus);

router.put("/users/approve/:id", adminAuth, approveUser);

router.put("/users/:id/pending", adminAuth, moveUserToPending);

router.put("/users/block/:id", adminAuth, blockUser);

router.put("/users/edit/:id", adminAuth, editUser);

router.put("/users/:id/preferences", adminAuth, updateUserPreferencesByAdmin);

router.post(
  "/users/:id/profile-pictures",
  adminAuth,
  profilePhotoUpload.array("profile_pictures", 10),
  uploadUserProfilePictures
);

router.delete(
  "/users/:id/profile-pictures",
  adminAuth,
  deleteUserProfilePicture
);

router.post(
  "/users/add",
  adminAuth,
  profilePhotoUpload.array("profile_pictures", 10),
  addUserFromAdmin
);

router.get("/dashboard/registrations", adminAuth, getUserRegistrationsPerMonth);

router.get("/dashboard/status-counts", adminAuth, getUserStatusCounts);

router.get("/users", adminAuth, getAllUsers);

router.get("/inquiries/all", adminAuth, getAllInquiries);
router.post("/inquiries/:id/reply", adminAuth, replyToInquiry);
router.put("/inquiries/:id/close", adminAuth, closeInquiry);

router.get("/user/:id", adminAuth, getUserById);

router.get("/subscriptions", adminAuth, getAllSubscriptions);
router.put(
  "/subscriptions/:subscriptionId/approve",
  adminAuth,
  approveSubscriptionPayment
);
router.put(
  "/subscriptions/:subscriptionId/reject",
  adminAuth,
  rejectSubscriptionPayment
);

//Edit page updatea apis:
router.put("/astrologies/:id", adminAuth, updateAstrologyDetails);
router.put("/educations/:id", adminAuth, updateEducationDetails);
router.put("/professions/:id", adminAuth, updateProfessionDetails);
router.put("/families/:id", adminAuth, updateFamilyDetails);
router.put("/user/:id/profile", adminAuth, updateUserProfile);

// Route to get user status by ID
router.get("/userstatus/:id/status", adminAuth, getUserStatus);

// Route to delete user by ID
router.delete("/deleteuser/:id", adminAuth, deleteUser);
router.put("/restoreuser/:id", adminAuth, restoreUser);

router.put(
  "/users/:id/content-flag/clear",
  adminAuth,
  clearUserContentFlag
);

// Route to change a user's password by admin
// /api/admin/auth/change-password/:userId
router.put("/change-password/:userId", adminAuth, changeUserPasswordByAdmin);

// QR
// Multer config (in-memory)
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post("/qr/upload", adminAuth, upload.single("image"), uploadQR);
router.get("/qr", getQR);

module.exports = router;
