// A function that gets argument as a function and return a function
// That return function used to execute argument function
module.exports = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
};
