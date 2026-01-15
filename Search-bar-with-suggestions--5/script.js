const Data = [
  { brand: "Toyota", model: "Corolla", manufacture_date: "2018-03-15" },
  { brand: "Honda", model: "Civic", manufacture_date: "2019-07-22" },
  { brand: "Suzuki", model: "Swift", manufacture_date: "2017-01-10" },
  { brand: "Hyundai", model: "Elantra", manufacture_date: "2020-11-05" },
  { brand: "Kia", model: "Sportage", manufacture_date: "2021-06-18" },
  { brand: "Toyota", model: "Camry", manufacture_date: "2016-09-30" },
  { brand: "Honda", model: "Accord", manufacture_date: "2018-12-12" },
  { brand: "Nissan", model: "Altima", manufacture_date: "2019-04-25" },
  { brand: "BMW", model: "X5", manufacture_date: "2020-08-14" },
  { brand: "Mercedes", model: "C-Class", manufacture_date: "2017-02-19" },
  { brand: "Audi", model: "A4", manufacture_date: "2018-05-27" },
  { brand: "Ford", model: "Focus", manufacture_date: "2016-10-08" },
  { brand: "Chevrolet", model: "Malibu", manufacture_date: "2019-01-16" },
  { brand: "Volkswagen", model: "Passat", manufacture_date: "2017-06-03" },
  { brand: "Tesla", model: "Model 3", manufacture_date: "2021-09-21" },
  { brand: "Tesla", model: "Model Y", manufacture_date: "2022-02-11" },
  { brand: "Mazda", model: "CX-5", manufacture_date: "2020-07-07" },
  { brand: "Subaru", model: "Impreza", manufacture_date: "2018-11-29" },
  { brand: "Mitsubishi", model: "Lancer", manufacture_date: "2015-04-17" },
  { brand: "Peugeot", model: "508", manufacture_date: "2019-08-09" },
  { brand: "Renault", model: "Megane", manufacture_date: "2017-12-01" },
  { brand: "Skoda", model: "Octavia", manufacture_date: "2020-03-26" },
  { brand: "Fiat", model: "Tipo", manufacture_date: "2016-05-13" },
  { brand: "Changan", model: "Alsvin", manufacture_date: "2021-01-28" },
  { brand: "Haval", model: "H6", manufacture_date: "2022-06-06" },
  { brand: "MG", model: "HS", manufacture_date: "2021-10-15" },
  { brand: "Isuzu", model: "D-Max", manufacture_date: "2019-09-04" },
  { brand: "Jeep", model: "Compass", manufacture_date: "2020-02-20" },
  { brand: "Land Rover", model: "Evoque", manufacture_date: "2018-07-31" },
  { brand: "Volvo", model: "XC60", manufacture_date: "2021-04-12" },
  { brand: "Toyota", model: "Yaris", manufacture_date: "2020-01-18" },
  { brand: "Honda", model: "City", manufacture_date: "2019-03-22" },
  { brand: "Suzuki", model: "Alto", manufacture_date: "2018-06-11" },
  { brand: "Hyundai", model: "Sonata", manufacture_date: "2021-09-09" },
  { brand: "Kia", model: "Picanto", manufacture_date: "2017-02-14" },
  { brand: "Nissan", model: "Sunny", manufacture_date: "2016-08-27" },
  { brand: "BMW", model: "3 Series", manufacture_date: "2019-11-03" },
  { brand: "Mercedes", model: "E-Class", manufacture_date: "2020-05-19" },
  { brand: "Audi", model: "Q7", manufacture_date: "2018-12-30" },
  { brand: "Ford", model: "Mustang", manufacture_date: "2021-04-07" },
  { brand: "Chevrolet", model: "Cruze", manufacture_date: "2017-07-16" },
  { brand: "Volkswagen", model: "Jetta", manufacture_date: "2019-02-08" },
  { brand: "Tesla", model: "Model S", manufacture_date: "2020-10-25" },
  { brand: "Mazda", model: "Mazda 3", manufacture_date: "2018-01-05" },
  { brand: "Subaru", model: "Forester", manufacture_date: "2021-06-12" },
  { brand: "Mitsubishi", model: "Outlander", manufacture_date: "2019-09-18" },
  { brand: "Peugeot", model: "3008", manufacture_date: "2020-03-11" },
  { brand: "Renault", model: "Duster", manufacture_date: "2017-11-29" },
  { brand: "Skoda", model: "Superb", manufacture_date: "2021-08-02" },
  { brand: "Fiat", model: "500", manufacture_date: "2016-04-21" },
  { brand: "Chery", model: "Tiggo 7", manufacture_date: "2022-01-15" },
  { brand: "Haval", model: "Jolion", manufacture_date: "2021-12-06" },
  { brand: "MG", model: "ZS", manufacture_date: "2020-06-24" },
  { brand: "Isuzu", model: "MU-X", manufacture_date: "2019-05-13" },
  { brand: "Jeep", model: "Wrangler", manufacture_date: "2018-09-01" },
  { brand: "Land Rover", model: "Discovery", manufacture_date: "2020-02-17" },
  { brand: "Volvo", model: "S90", manufacture_date: "2019-07-28" },
  { brand: "Lexus", model: "RX 350", manufacture_date: "2021-03-09" },
  { brand: "Porsche", model: "Cayenne", manufacture_date: "2018-10-20" },
  { brand: "Jaguar", model: "XF", manufacture_date: "2017-01-14" },
  { brand: "Honda", model: "Civic", manufacture_date: "2017-05-10" },
  { brand: "Toyota", model: "Camry", manufacture_date: "2019-08-22" },
  { brand: "Suzuki", model: "Swift", manufacture_date: "2016-11-03" },
  { brand: "Hyundai", model: "Elantra", manufacture_date: "2020-01-18" },
  { brand: "Kia", model: "Sportage", manufacture_date: "2021-04-12" },
  { brand: "Ford", model: "Focus", manufacture_date: "2015-09-30" },
  { brand: "Chevrolet", model: "Malibu", manufacture_date: "2018-06-25" },
  { brand: "Nissan", model: "Altima", manufacture_date: "2019-02-14" },
  { brand: "Mazda", model: "CX-5", manufacture_date: "2020-10-05" },
  { brand: "BMW", model: "320i", manufacture_date: "2017-12-01" },
  { brand: "Audi", model: "A4", manufacture_date: "2018-07-19" },
  { brand: "Mercedes", model: "C-Class", manufacture_date: "2019-03-27" },
  { brand: "Volkswagen", model: "Golf", manufacture_date: "2016-04-08" },
  { brand: "Skoda", model: "Octavia", manufacture_date: "2020-09-16" },
  { brand: "Renault", model: "Duster", manufacture_date: "2017-01-21" },
  { brand: "Peugeot", model: "3008", manufacture_date: "2018-11-11" },
  { brand: "Subaru", model: "Impreza", manufacture_date: "2019-06-02" },
  { brand: "Mitsubishi", model: "Lancer", manufacture_date: "2015-08-17" },
  { brand: "Tesla", model: "Model 3", manufacture_date: "2021-02-09" },
  { brand: "Volvo", model: "XC60", manufacture_date: "2020-05-28" },
  { brand: "Jaguar", model: "XE", manufacture_date: "2018-10-14" },
  { brand: "Land Rover", model: "Evoque", manufacture_date: "2019-12-06" },
  { brand: "Porsche", model: "Cayenne", manufacture_date: "2017-07-01" },
  { brand: "Lexus", model: "RX 350", manufacture_date: "2020-03-23" },
  { brand: "Infiniti", model: "Q50", manufacture_date: "2018-06-18" },
  { brand: "Acura", model: "TLX", manufacture_date: "2019-09-09" },
  { brand: "Genesis", model: "G70", manufacture_date: "2021-01-30" },
  { brand: "Mini", model: "Cooper", manufacture_date: "2016-02-12" },
  { brand: "Fiat", model: "500", manufacture_date: "2015-05-19" },
  { brand: "Alfa Romeo", model: "Giulia", manufacture_date: "2018-08-26" },
  { brand: "Chery", model: "Tiggo 7", manufacture_date: "2020-11-15" },
  { brand: "Haval", model: "H6", manufacture_date: "2021-06-07" },
  { brand: "Proton", model: "Saga", manufacture_date: "2017-04-04" },
  { brand: "Perodua", model: "Myvi", manufacture_date: "2019-10-10" },
  { brand: "Tata", model: "Nexon", manufacture_date: "2020-12-20" },
  { brand: "Mahindra", model: "XUV500", manufacture_date: "2018-09-01" },
  { brand: "BYD", model: "Atto 3", manufacture_date: "2022-03-18" },
  { brand: "MG", model: "HS", manufacture_date: "2021-07-25" },
  { brand: "Isuzu", model: "D-Max", manufacture_date: "2019-01-05" },
  { brand: "Jeep", model: "Compass", manufacture_date: "2020-08-13" }


];

const searchBox = document.getElementById("search-box");
const suggestionsList = document.getElementsByClassName("suggestions");
const liElements = suggestionsList[0].children;

searchBox.addEventListener("input", (e) => {
  const inputValue = e.target.value.toLowerCase();
  const regex = new RegExp(`^${inputValue}`, "gi");

  const finaldata = Data.filter(
    (item) => item.brand.match(regex) || item.model.match(regex)
  );
  suggestionsList[0].innerHTML = "";
  finaldata.map((item, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
       <span class="singalspan">
        Company: ${item.brand.replace(
          regex,
          (match) => `<span class="highlight">${match}</span>`
        )}
       </span>
       <span >
        Model: ${item.model.replace(
          regex,
          (match) => `<span class="highlight">${match}</span>`
        )} 
       </span>
       <span>
           Manufactured: ${item.manufacture_date}
       </span>
    `;
    suggestionsList[0].appendChild(li);
  });
});

Data.map((item, i) => {
  const li = document.createElement("li");
  li.classList.add("licontainer");
  li.innerHTML = `
     <span class="singalspan">
      Company: ${item.brand}
     </span>
     <span >
      Model: ${item.model} 
     </span>
     <span>
         Manufactured: ${item.manufacture_date}
     </span>
  `;
  suggestionsList[0].appendChild(li);
});
