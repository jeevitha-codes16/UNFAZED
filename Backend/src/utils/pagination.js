
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

const getPositiveInteger = (value, fallback) => {
  if (value === undefined || value === null || value === "") {
    return fallback;
  }

  const parsedValue = Number(value);

  if (!Number.isSafeInteger(parsedValue) || parsedValue < 1) {
    return fallback;
  }

  return parsedValue;
};

const getPagination = (query = {}) => {
  const page = getPositiveInteger(
    query.page,
    DEFAULT_PAGE
  );

  const requestedLimit = getPositiveInteger(
    query.limit,
    DEFAULT_LIMIT
  );

  const limit = Math.min(requestedLimit, MAX_LIMIT);

  const skip = (page - 1) * limit;

  return {
    page,
    limit,
    skip
  };
};

module.exports = getPagination;
