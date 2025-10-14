//““asyncHandler takes an async route function and returns a new function Express can use. It calls the async function inside Promise.resolve(), ensuring it’s always treated as a promise. If the function succeeds, the response is sent normally. If it throws an error, .catch(next) automatically passes the error to Express’s error middleware. This removes the need for explicit try-catch blocks in every route and ensures consistent error handling across the app.”

// app.get("/route", async (req, res) => {
//   const data = await someAsyncFunction();
//   res.send(data);
// });
// If someAsyncFunction() throws an error, Express won’t catch it automatically.

// You’d have to wrap it in a try-catch manually every time.

// asyncHandler removes the need for try-catch in every route.
const asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch(next);
  };
};

export { asyncHandler }