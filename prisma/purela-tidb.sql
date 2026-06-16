CREATE TABLE IF NOT EXISTS PurelaUser (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  name VARCHAR(191) NULL,
  email VARCHAR(191) NULL,
  emailVerified DATETIME(3) NULL,
  image VARCHAR(191) NULL,
  passwordHash VARCHAR(191) NULL,
  phone VARCHAR(191) NULL,
  phoneVerified BOOLEAN NOT NULL DEFAULT false,
  role VARCHAR(32) NOT NULL DEFAULT 'CUSTOMER',
  loyaltyPoints INT NOT NULL DEFAULT 0,
  referralCode VARCHAR(191) NULL,
  createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updatedAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  UNIQUE KEY PurelaUser_email_key (email),
  UNIQUE KEY PurelaUser_phone_key (phone),
  UNIQUE KEY PurelaUser_referralCode_key (referralCode)
);

CREATE TABLE IF NOT EXISTS PurelaAccount (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  userId VARCHAR(191) NOT NULL,
  type VARCHAR(191) NOT NULL,
  provider VARCHAR(191) NOT NULL,
  providerAccountId VARCHAR(191) NOT NULL,
  refresh_token TEXT NULL,
  access_token TEXT NULL,
  expires_at INT NULL,
  token_type VARCHAR(191) NULL,
  scope VARCHAR(191) NULL,
  id_token TEXT NULL,
  session_state VARCHAR(191) NULL,
  UNIQUE KEY PurelaAccount_provider_providerAccountId_key (provider, providerAccountId),
  KEY PurelaAccount_userId_idx (userId)
);

CREATE TABLE IF NOT EXISTS PurelaSession (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  sessionToken VARCHAR(191) NOT NULL,
  userId VARCHAR(191) NOT NULL,
  expires DATETIME(3) NOT NULL,
  UNIQUE KEY PurelaSession_sessionToken_key (sessionToken),
  KEY PurelaSession_userId_idx (userId)
);

CREATE TABLE IF NOT EXISTS PurelaVerificationToken (
  identifier VARCHAR(191) NOT NULL,
  token VARCHAR(191) NOT NULL,
  expires DATETIME(3) NOT NULL,
  UNIQUE KEY PurelaVerificationToken_token_key (token),
  UNIQUE KEY PurelaVerificationToken_identifier_token_key (identifier, token)
);

CREATE TABLE IF NOT EXISTS PurelaSupplier (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  name VARCHAR(191) NOT NULL,
  contactName VARCHAR(191) NULL,
  email VARCHAR(191) NULL,
  phone VARCHAR(191) NULL,
  createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
);

CREATE TABLE IF NOT EXISTS PurelaCategory (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  name VARCHAR(191) NOT NULL,
  slug VARCHAR(191) NOT NULL,
  parentId VARCHAR(191) NULL,
  createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  UNIQUE KEY PurelaCategory_name_key (name),
  UNIQUE KEY PurelaCategory_slug_key (slug),
  KEY PurelaCategory_parentId_idx (parentId)
);

CREATE TABLE IF NOT EXISTS PurelaProduct (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  name VARCHAR(191) NOT NULL,
  genericName VARCHAR(191) NOT NULL DEFAULT '',
  brandName VARCHAR(191) NOT NULL DEFAULT '',
  description TEXT NOT NULL,
  images JSON NULL,
  sku VARCHAR(191) NOT NULL,
  barcode VARCHAR(191) NULL,
  categoryId VARCHAR(191) NULL,
  manufacturer VARCHAR(191) NOT NULL DEFAULT '',
  supplierId VARCHAR(191) NULL,
  batchNumber VARCHAR(191) NOT NULL DEFAULT '',
  expiryDate DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  stockQuantity INT NOT NULL DEFAULT 0,
  sellingPrice DECIMAL(10,2) NOT NULL DEFAULT 0,
  discountPrice DECIMAL(10,2) NULL,
  prescriptionRequired BOOLEAN NOT NULL DEFAULT false,
  dosageInformation TEXT NULL,
  sideEffects TEXT NULL,
  storageInformation TEXT NULL,
  createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updatedAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  UNIQUE KEY PurelaProduct_sku_key (sku),
  UNIQUE KEY PurelaProduct_barcode_key (barcode),
  KEY PurelaProduct_categoryId_idx (categoryId),
  KEY PurelaProduct_supplierId_idx (supplierId)
);

CREATE TABLE IF NOT EXISTS PurelaPrescription (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  userId VARCHAR(191) NULL,
  files JSON NULL,
  note VARCHAR(191) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'PENDING',
  pharmacistId VARCHAR(191) NULL,
  pharmacistNote VARCHAR(191) NULL,
  createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updatedAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  KEY PurelaPrescription_userId_idx (userId)
);

CREATE TABLE IF NOT EXISTS PurelaAddress (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  userId VARCHAR(191) NULL,
  label VARCHAR(191) NOT NULL,
  line1 VARCHAR(191) NOT NULL DEFAULT '',
  line2 VARCHAR(191) NULL,
  city VARCHAR(191) NOT NULL,
  state VARCHAR(191) NOT NULL DEFAULT '',
  postalCode VARCHAR(191) NULL,
  country VARCHAR(191) NOT NULL DEFAULT 'US',
  KEY PurelaAddress_userId_idx (userId)
);

CREATE TABLE IF NOT EXISTS PurelaOrder (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  orderNumber VARCHAR(191) NOT NULL,
  userId VARCHAR(191) NULL,
  guestEmail VARCHAR(191) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'PENDING',
  subtotal DECIMAL(10,2) NOT NULL DEFAULT 0,
  discount DECIMAL(10,2) NOT NULL DEFAULT 0,
  deliveryFee DECIMAL(10,2) NOT NULL DEFAULT 0,
  total DECIMAL(10,2) NOT NULL DEFAULT 0,
  couponCode VARCHAR(191) NULL,
  deliveryMethod VARCHAR(191) NOT NULL DEFAULT 'NATIONWIDE',
  scheduledFor DATETIME(3) NULL,
  prescriptionId VARCHAR(191) NULL,
  addressId VARCHAR(191) NULL,
  createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updatedAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  UNIQUE KEY PurelaOrder_orderNumber_key (orderNumber),
  KEY PurelaOrder_userId_idx (userId),
  KEY PurelaOrder_prescriptionId_idx (prescriptionId),
  KEY PurelaOrder_addressId_idx (addressId)
);

CREATE TABLE IF NOT EXISTS PurelaOrderItem (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  orderId VARCHAR(191) NOT NULL,
  productId VARCHAR(191) NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  KEY PurelaOrderItem_orderId_idx (orderId),
  KEY PurelaOrderItem_productId_idx (productId)
);

CREATE TABLE IF NOT EXISTS PurelaPayment (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  orderId VARCHAR(191) NOT NULL,
  provider VARCHAR(191) NOT NULL,
  providerRef VARCHAR(191) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'PENDING',
  amount DECIMAL(10,2) NOT NULL,
  createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  UNIQUE KEY PurelaPayment_orderId_key (orderId)
);

CREATE TABLE IF NOT EXISTS PurelaReview (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  userId VARCHAR(191) NOT NULL,
  productId VARCHAR(191) NOT NULL,
  rating INT NOT NULL,
  comment VARCHAR(191) NOT NULL,
  createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  KEY PurelaReview_userId_idx (userId),
  KEY PurelaReview_productId_idx (productId)
);

CREATE TABLE IF NOT EXISTS PurelaNotification (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  userId VARCHAR(191) NOT NULL,
  channel VARCHAR(191) NOT NULL,
  title VARCHAR(191) NOT NULL,
  message VARCHAR(191) NOT NULL,
  `read` BOOLEAN NOT NULL DEFAULT false,
  createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  KEY PurelaNotification_userId_idx (userId)
);

CREATE TABLE IF NOT EXISTS PurelaInventoryLog (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  productId VARCHAR(191) NOT NULL,
  `change` INT NOT NULL,
  reason VARCHAR(191) NOT NULL,
  createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  KEY PurelaInventoryLog_productId_idx (productId)
);

CREATE TABLE IF NOT EXISTS PurelaDeliveryTracking (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  orderId VARCHAR(191) NOT NULL,
  riderId VARCHAR(191) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'RIDER_ASSIGNED',
  trackingCode VARCHAR(191) NOT NULL,
  estimatedTime DATETIME(3) NULL,
  deliveredAt DATETIME(3) NULL,
  createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  UNIQUE KEY PurelaDeliveryTracking_orderId_key (orderId),
  UNIQUE KEY PurelaDeliveryTracking_trackingCode_key (trackingCode)
);

CREATE TABLE IF NOT EXISTS PurelaWishlistItem (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  userId VARCHAR(191) NOT NULL,
  productId VARCHAR(191) NOT NULL,
  createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  UNIQUE KEY PurelaWishlistItem_userId_productId_key (userId, productId),
  KEY PurelaWishlistItem_productId_idx (productId)
);

CREATE TABLE IF NOT EXISTS PurelaMedicineReminder (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  userId VARCHAR(191) NOT NULL,
  productId VARCHAR(191) NULL,
  medicine VARCHAR(191) NOT NULL,
  schedule VARCHAR(191) NOT NULL,
  nextDoseAt DATETIME(3) NOT NULL,
  refillAt DATETIME(3) NULL,
  active BOOLEAN NOT NULL DEFAULT true,
  KEY PurelaMedicineReminder_userId_idx (userId),
  KEY PurelaMedicineReminder_productId_idx (productId)
);

CREATE TABLE IF NOT EXISTS PurelaChatMessage (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  customerId VARCHAR(191) NOT NULL,
  pharmacistId VARCHAR(191) NULL,
  message TEXT NOT NULL,
  createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  KEY PurelaChatMessage_customerId_idx (customerId),
  KEY PurelaChatMessage_pharmacistId_idx (pharmacistId)
);
