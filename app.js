// Chp 14-16

// Q:1

literal_notation_Array = []

// Q:2

Object_notation_Array = new Array()

// Q:3

Strings_Array = ["Aarij","Asad"]

// Q:4

Numbers_Array = [1,2,3]

// Q:5

Boolean_Array = [true,false]

// Q:6

Mixed_Array = ["Aarij",1,true]

// Q:7

qualifications = [",SSC <br>"," HSC <br>","BCS <br>","BS<br>","BCOM<br>","MS<br>","M.Phil<br>","PhD<br>"]
document.write("<b>Qualifications</b><br><br>")
document.write(qualifications)

// Q:8

var student = ["Aarij","Asad","Shayan"]
var score = [400,200,300]
var percentage1 = (score[0] / 500) * 100
var percentage2 = (score[1] / 500) * 100
var percentage3 = (score[2] / 500) * 100
document.write("Score of ",student[0]," is ",score[0],". Percentage: ", percentage1,"%<br>")
document.write("Score of ",student[1]," is ",score[1],". Percentage: ", percentage2,"%<br>")
document.write("Score of ",student[2]," is ",score[2],". Percentage: ", percentage3,"%<br>")

// Q:9

// (a)
var color = ["Red","Green","Blue","Purple"]
document.write("<b>Colors: </b><br><br>",color,"<br><br>")
var new_color = prompt("What color you wnat to Add in First")
color.unshift(new_color)
document.write("<b> Updated Colors: </b><br><br>",color,"<br><br>")

// (b)
var color = ["Red","Green","Blue","Purple"]
document.write("<b>Colors: </b><br><br>",color,"<br><br>")
var new_color = prompt("What color you want to add in the end")
color.push(new_color)
document.write("<b> Updated Colors: </b><br><br>",color,"<br><br>")

// (c)
var color = ["Red","Green","Blue","Purple"]
document.write("<b>Colors: </b><br><br>",color,"<br><br>")
var color1 = prompt("Enter Your First Color")
var color2 = prompt("Enter Your Second Color")
color.unshift(color1,color2)
document.write("<b> Updated Colors: </b><br><br>",color,"<br><br>")

// (d)
var color = ["Red","Green","Blue","Purple"]
document.write("<b>Colors: </b><br><br>",color,"<br><br>")
color.shift()
document.write("<b> Updated Colors: </b><br><br>",color,"<br><br>")

// (e)
var color = ["Red","Green","Blue","Purple"]
document.write("<b>Colors: </b><br><br>",color,"<br><br>")
color.pop()
document.write("<b> Updated Colors: </b><br><br>",color,"<br><br>")

// (f)
var color = ["Red","Green","Blue","Purple"]
document.write("<b>Colors: </b><br><br>",color,"<br><br>")
var index = +prompt("Which index you want to add a color")
var name = prompt("What is the name of your color")
color.splice(index,0,name)
document.write("<b> Updated Colors: </b><br><br>",color,"<br><br>")

// (g)
var color = ["Red","Green","Blue","Purple"]
document.write("<b>Colors: </b><br><br>",color,"<br><br>")
var index = +prompt("Which index you want to delete a color")
var del = +prompt("How many colors you want to delete")
color.splice(index,del)
document.write("<b> Updated Colors: </b><br><br>",color,"<br><br>")

// Q:10

var student_score = [320,230,480,120]
document.write("<b>Scores of Students : </b>",student_score,"<br><br>")
student_score.sort()
document.write("<b>Ordered Score Of Students : </b>",student_score)

// Q:11

var city = ["Karachi","Lahore","Islamabad","Quetta","Peshawar"]
var sel = city.slice(2,4)
document.write("<b>City: </b><br><br>",city,"<br><br>")
document.write("<b> Updated City: </b><br><br>",sel,"<br><br>")

// Q:12

Array = ["This","is","my","cat"]
 var array_s = Array.join()
 var array_ws = Array.join(" ")
document.write(array_s,"<br>")
document.write(array_ws)

// Q:13

var devices = ["Keyboard","Mouse","Printer","Monitor"]
document.write(devices.shift(),"<br>")
document.write(devices.shift(),"<br>")
document.write(devices.shift(),"<br>")
document.write(devices.shift(),"<br>")

// Q:14

var devices = ["Keyboard","Mouse","Printer","Monitor"]
document.write(devices.pop(),"<br>")
document.write(devices.pop(),"<br>")
document.write(devices.pop(),"<br>")
document.write(devices.pop(),"<br>")

// Q:15

let devices = ["Keyboard", "Mouse", "Monitor", "Printer"];
let dropdown = document.getElementById("devices");

devices.forEach(item => {
    dropdown.innerHTML += `<option>${item}</option>`;
});


