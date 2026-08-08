const generateReferralCode = () => {
  const prefix = "INV";

  const randomPart = Math.random()
    .toString(36)
    .substring(2, 8)
    .toUpperCase();

  return `${prefix}${randomPart}`;
};

module.exports = generateReferralCode;