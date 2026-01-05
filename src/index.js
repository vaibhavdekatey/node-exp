import dotenv from "dotenv";
import { app } from "./app.js";

const port = 3000;

app.on(Error, (error) => console.log("Error: ", error));

(async () => {
  try {
    app.listen(port, () => {
      console.log(`Server is running at port : ${port}`);
    });
  } catch (error) {
    console.log(`Error: Something went wrong, ${error}`);
  }
})();
