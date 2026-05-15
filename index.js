// npm init -y
// package.json should be created and make type = module to import the package
// install the packages from the npm pk1.inquirer pk2.qr-image

// use inquirer package to get user input
import inquirer from 'inquirer';
import qr from 'qr-image';
import fs from 'fs';



inquirer
  .prompt([
    {
      message: "enter the url",
      name: "url"

    }
  ])
  .then((answers) => {
    var url = answers.url;
    var qr_svg = qr.image(url);
    qr_svg.pipe(fs.createWriteStream('images/v-tech.png'));

    fs.writeFile("url.text", url, function (err) {
      if (err) throw err;
      console.log("the file has been saved!");


    });

  })
  .catch((error) => {
    if (error.isTtyError) {

      // Prompt couldn't be rendered in the current environment
    } else {
      // Something else went wrong
    }
  });