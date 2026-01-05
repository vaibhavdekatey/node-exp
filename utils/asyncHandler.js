const asyncHandler = (reqestHandler) => {
  return (req, res, next) => {
    Promise.resolve(reqestHandler(res, req, next)).catch((err) => next(err));
  };
};
export { asyncHandler };

// the basic being here if i want to pass another function with this (maybe async)
// export const asyncHandler = (func) => {() => {}}
