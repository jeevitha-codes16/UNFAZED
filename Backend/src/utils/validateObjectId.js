
const OBJECT_ID_PATTERN = /^[0-9a-fA-F]{24}$/;

const isValidObjectId = (id) => {
  if (typeof id !== "string") {
    return false;
  }

  return OBJECT_ID_PATTERN.test(id);
};

module.exports = {
  isValidObjectId,
};
