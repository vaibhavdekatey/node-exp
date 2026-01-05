const promise = new Promise((resolve, reject) => {
  console.log("this is yet on pending");
  setTimeout(() => {
    resolve("Hello, this promise is resolved");
  }, 5000);
});

promise.then(() => {
  console.log(promise);
});
