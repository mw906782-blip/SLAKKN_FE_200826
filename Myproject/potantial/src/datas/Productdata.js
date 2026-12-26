import biozymechoco1kg from "../assets/Myassets/Images/bioc.png"
import biozymechoco2kg from "../assets/Myassets/Images/bioc2.png"
import biozymechoco5kg from "../assets/Myassets/Images/bioc5.png"
import biozymevanilla1kg from "../assets/Myassets/Images/biov.png"
import biozymevanilla2kg from "../assets/Myassets/Images/biov2.png"
import biozymevanilla5kg from "../assets/Myassets/Images/biov5.png"
import biozymebuttercotch1kg from "../assets/Myassets/Images/biob.png"
import biozymebuttercotch2kg from "../assets/Myassets/Images/biob2.png"
import biozymebuttercotch5kg from "../assets/Myassets/Images/biob5.png"
import massgainer3kg from "../assets/Myassets/Images/mass3.png"
import massgainer5kg from "../assets/Myassets/Images/mass5.png"
import isochocolate1kg from "../assets/Myassets/Images/isoc1.png"
import isochocolate2kg from "../assets/Myassets/Images/isoc2.png"
import isochocolate5kg from "../assets/Myassets/Images/isoc5.png"
import isocvanilla1kg from "../assets/Myassets/Images/isov1.png"
import isocvanilla2kg from "../assets/Myassets/Images/isov2.png"
import isocvanilla5kg from "../assets/Myassets/Images/isov5.png"
import creatineunflavoured100g from "../assets/Myassets/Images/cu100.png"
import creatineunflavoured250g from "../assets/Myassets/Images/cu250.png"
import creatineunflavoured500g from "../assets/Myassets/Images/cu500.png"
import creatinecitrus100g from "../assets/Myassets/Images/cfc100.png"
import creatinecitrus250g from "../assets/Myassets/Images/cfc250.png"
import creatinecitrus500g from "../assets/Myassets/Images/cfc500.png"
import creatinewatermelonkoolaid100g from "../assets/Myassets/Images/cfk100.png"
import creatinewatermelonkoolaid250g from "../assets/Myassets/Images/cfk250.png"
import creatinewatermelonkoolaid500g from "../assets/Myassets/Images/cfk500.png"
import preworkoutblackcurrent250g from "../assets/Myassets/Images/preb.png"
import preworkoutcitrus250g from "../assets/Myassets/Images/prec.png"
import preworkoutstrawberry250g from "../assets/Myassets/Images/pres.png"
import oatschoco1kg from "../assets/Myassets/Images/oatsc.png"
import oatsunflavoured1kg from "../assets/Myassets/Images/oatsf.png"
import meusali1kg from "../assets/Myassets/Images/meusali.png"
import peanut250g from "../assets/Myassets/Images/peanut.png"
import peanutchoco100 from "../assets/Myassets/Images/peanutc100.png"
import peanutchoco250 from "../assets/Myassets/Images/peanutc250.png"
import fishoil90tablet from "../assets/Myassets/Images/fisho.png"
import megnisium90tablet from "../assets/Myassets/Images/megt.png"
import multivitamin90tablet from "../assets/Myassets/Images/multit.png"
import oversizetshirt from "../assets/Myassets/Images/t1.png"
import tshirt from "../assets/Myassets/Images/t2.png"
import oversizetshirt2 from "../assets/Myassets/Images/t2o.png"
import tshirt2 from "../assets/Myassets/Images/t3.png"
import tshirt3 from "../assets/Myassets/Images/t4.png"
import oversizetshirt3 from "../assets/Myassets/Images/to3.png"
import compresstshirtfullhandredline from "../assets/Myassets/Images/ctf3.png"
import compresstshirtfullhandblueline from "../assets/Myassets/Images/ctf2.png"
import compresstshirtfullhandgreenline from "../assets/Myassets/Images/ctf.png"
import compresstshirthalfhandredline from "../assets/Myassets/Images/cth3.png"
import compresstshirthalfhandblueline from "../assets/Myassets/Images/cth2.png"
import compresstshirthalfhandgreenline from "../assets/Myassets/Images/cth.png"
import shoesblack from "../assets/Myassets/Images/bs.png"
import shoesgreenblue from "../assets/Myassets/Images/gbs.png"
import shoesblue from "../assets/Myassets/Images/nbs.png"
import shoesorange from "../assets/Myassets/Images/os.png"
import shoeswhite from "../assets/Myassets/Images/ws.png"




const createProduct = (
  id, name, category, weight, type, flavour,
  price, offerPrice, image
) => ({
  id,
  name,
  category,
  weight,
  type,
  flavour,
  price,
  originalPrice: price,
  discount: Math.round(((price - offerPrice) / price) * 100),
  offerPrice,
  image,
});

const Productdata = [



  createProduct(1, "Biozyme Performance Whey", "protein", "1 kg", "Performance Whey", "Rich Chocolate", 3699, 3500, biozymechoco1kg),
  createProduct(2, "Biozyme Performance Whey", "protein", "2 kg", "Performance Whey", "Rich Chocolate", 7699, 7500, biozymechoco2kg),
  createProduct(3, "Biozyme Performance Whey", "protein", "5 kg", "Performance Whey", "Rich Chocolate", 17500, 15000, biozymechoco5kg),

  createProduct(4, "Biozyme Performance Whey", "protein", "1 kg", "Performance Whey", "Rich Vanilla", 3699, 3500, biozymevanilla1kg),
  createProduct(5, "Biozyme Performance Whey", "protein", "2 kg", "Performance Whey", "Rich Vanilla", 7699, 7500, biozymevanilla2kg),
  createProduct(6, "Biozyme Performance Whey", "protein", "5 kg", "Performance Whey", "Rich Vanilla", 17500, 15000, biozymevanilla5kg),

  createProduct(7, "Biozyme Performance Whey", "protein", "1 kg", "Performance Whey", "Butter Scotch", 3699, 3500, biozymebuttercotch1kg),
  createProduct(8, "Biozyme Performance Whey", "protein", "2 kg", "Performance Whey", "Butter Scotch", 7699, 7500, biozymebuttercotch2kg),
  createProduct(9, "Biozyme Performance Whey", "protein", "5 kg", "Performance Whey", "Butter Scotch", 17500, 15000, biozymebuttercotch5kg),

  createProduct(10, "Mass Gainer", "protein", "3 kg", "Mass Gainer", "Chocolate", 3200, 3200, massgainer3kg),
  createProduct(11, "Mass Gainer", "protein", "5 kg", "Mass Gainer", "Chocolate", 5500, 5500, massgainer5kg),

  createProduct(12, "Iso Whey", "protein", "1 kg", "Isolate Whey", "Chocolate", 6100, 5899, isochocolate1kg),
  createProduct(13, "Iso Whey", "protein", "2 kg", "Isolate Whey", "Chocolate", 11000, 10199, isochocolate2kg),
  createProduct(14, "Iso Whey", "protein", "5 kg", "Isolate Whey", "Chocolate", 35000, 33000, isochocolate5kg),

  createProduct(15, "Iso Whey", "protein", "1 kg", "Isolate Whey", "Vanilla", 6100, 5899, isocvanilla1kg),
  createProduct(16, "Iso Whey", "protein", "2 kg", "Isolate Whey", "Vanilla", 11000, 10199, isocvanilla2kg),
  createProduct(17, "Iso Whey", "protein", "5 kg", "Isolate Whey", "Vanilla", 35000, 33000, isocvanilla5kg),



  createProduct(18, "Creatine Monohydrate", "creatine", "100 g", "Creatine", "Unflavoured", 400, 400, creatineunflavoured100g),
  createProduct(19, "Creatine Monohydrate", "creatine", "250 g", "Creatine", "Unflavoured", 900, 850, creatineunflavoured250g),
  createProduct(20, "Creatine Monohydrate", "creatine", "500 g", "Creatine", "Unflavoured", 1800, 1699, creatineunflavoured500g),

  createProduct(21, "Creatine Monohydrate", "creatine", "100 g", "Creatine", "Citrus", 400, 400, creatinecitrus100g),
  createProduct(22, "Creatine Monohydrate", "creatine", "250 g", "Creatine", "Citrus", 900, 850, creatinecitrus250g),
  createProduct(23, "Creatine Monohydrate", "creatine", "500 g", "Creatine", "Citrus", 1800, 1699, creatinecitrus500g),

  createProduct(24, "Creatine Monohydrate", "creatine", "100 g", "Creatine", "Watermelon Kool-Aid", 400, 400, creatinewatermelonkoolaid100g),
  createProduct(25, "Creatine Monohydrate", "creatine", "250 g", "Creatine", "Watermelon Kool-Aid", 900, 850, creatinewatermelonkoolaid250g),
  createProduct(26, "Creatine Monohydrate", "creatine", "500 g", "Creatine", "Watermelon Kool-Aid", 1800, 1699, creatinewatermelonkoolaid500g),

 

  createProduct(27, "Pre-Workout", "preworkout", "250 g", "Pre-Workout", "Blackcurrant", 999, 899, preworkoutblackcurrent250g),
  createProduct(28, "Pre-Workout", "preworkout", "250 g", "Pre-Workout", "Citrus", 999, 899, preworkoutcitrus250g),
  createProduct(29, "Pre-Workout", "preworkout", "250 g", "Pre-Workout", "Strawberry", 999, 899, preworkoutstrawberry250g),

 

  createProduct(30, "Chocolate Oats", "meal", "1 kg", "Oats", "Chocolate", 450, 400, oatschoco1kg),
  createProduct(31, "Unflavoured Oats", "meal", "1 kg", "Oats", "Unflavoured", 399, 399, oatsunflavoured1kg),
  createProduct(32, "Muesli", "meal", "1 kg", "Muesli", "Original", 400, 400, meusali1kg),

  createProduct(33, "Peanut Butter", "meal", "250 g", "Peanut Butter", "Original", 299, 279, peanut250g),
  createProduct(34, "Chocolate Peanut Butter", "meal", "100 g", "Peanut Butter", "Chocolate", 149, 139, peanutchoco100),
  createProduct(35, "Chocolate Peanut Butter", "meal", "250 g", "Peanut Butter", "Chocolate", 299, 279, peanutchoco250),

  createProduct(36, "Fish Oil", "meal", "90 tablets", "Supplement", "Unflavoured", 699, 599, fishoil90tablet),
  createProduct(37, "Magnesium", "meal", "90 tablets", "Supplement", "Unflavoured", 599, 499, megnisium90tablet),
  createProduct(38, "Multivitamin", "meal", "90 tablets", "Supplement", "Unflavoured", 499, 449, multivitamin90tablet),

 

  createProduct(39, "Oversized T-Shirt", "merch", "Standard", "Oversized T-Shirt", "Design 1", 600, 550, oversizetshirt),
  createProduct(40, "Regular T-Shirt", "merch", "Standard", "Regular T-Shirt", "Design 1", 500, 459, tshirt),
  createProduct(41, "Oversized T-Shirt", "merch", "Standard", "Oversized T-Shirt", "Design 2", 600, 550, oversizetshirt2),
  createProduct(42, "Regular T-Shirt", "merch", "Standard", "Regular T-Shirt", "Design 2", 500, 459, tshirt2),
  createProduct(43, "Regular T-Shirt", "merch", "Standard", "Regular T-Shirt", "Design 3", 500, 459, tshirt3),
  createProduct(44, "Oversized T-Shirt", "merch", "Standard", "Oversized T-Shirt", "Design 3", 600, 550, oversizetshirt3),

  createProduct(45, "Compression T-Shirt", "merch", "Full Hand", "Compression Wear", "Red Line", 1299, 1199, compresstshirtfullhandredline),
  createProduct(46, "Compression T-Shirt", "merch", "Full Hand", "Compression Wear", "Blue Line", 1199, 1099, compresstshirtfullhandblueline),
  createProduct(47, "Compression T-Shirt", "merch", "Full Hand", "Compression Wear", "Green Line", 1099, 999, compresstshirtfullhandgreenline),

  createProduct(48, "Compression T-Shirt", "merch", "Half Hand", "Compression Wear", "Red Line", 1099, 999, compresstshirthalfhandredline),
  createProduct(49, "Compression T-Shirt", "merch", "Half Hand", "Compression Wear", "Blue Line", 999, 899, compresstshirthalfhandblueline),
  createProduct(50, "Compression T-Shirt", "merch", "Half Hand", "Compression Wear", "Green Line", 899, 849, compresstshirthalfhandgreenline),

  
  createProduct(51, "Potential Sports Shoes", "shoes", "Standard", "Sports Shoes", "Black", 799, 699, shoesblack),
  createProduct(52, "Potential Sports Shoes", "shoes", "Standard", "Sports Shoes", "Green Blue", 849, 749, shoesgreenblue),
  createProduct(53, "Potential Sports Shoes", "shoes", "Standard", "Sports Shoes", "Blue", 899, 799, shoesblue),
  createProduct(54, "Potential Sports Shoes", "shoes", "Standard", "Sports Shoes", "Orange", 1199, 999, shoesorange),
  createProduct(55, "Potential Sports Shoes", "shoes", "Standard", "Sports Shoes", "White", 1499, 1299, shoeswhite),

];

export default Productdata;
