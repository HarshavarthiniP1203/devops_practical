function addBook(){

let id=document.getElementById("bookId").value;
let title=document.getElementById("title").value;
let author=document.getElementById("author").value;
let department=document.getElementById("department").value;
let copies=document.getElementById("copies").value;
let issue=document.getElementById("issueDate").value;
let ret=document.getElementById("returnDate").value;

if(id=="" || title=="" || author=="")
{
alert("Enter required fields");
return;
}

let table=document.getElementById("bookTable");

let row=table.insertRow();

row.insertCell(0).innerHTML=id;
row.insertCell(1).innerHTML=title;
row.insertCell(2).innerHTML=author;
row.insertCell(3).innerHTML=department;
row.insertCell(4).innerHTML=copies;
row.insertCell(5).innerHTML=issue;
row.insertCell(6).innerHTML=ret;

let action=row.insertCell(7);

action.innerHTML=
"<button onclick='issueBook(this)'>Issue</button>"+
"<button onclick='returnBook(this)'>Return</button>";

clearFields();

}


function issueBook(btn){

let row=btn.parentNode.parentNode;

let copies=row.cells[4];

let count=parseInt(copies.innerHTML);

if(count>0)
{
count=count-5;
copies.innerHTML=count;
}
else
{
alert("No copies available");
}

}


function returnBook(btn){

let row=btn.parentNode.parentNode;

let copies=row.cells[4];

let count=parseInt(copies.innerHTML);

count++;


copies.innerHTML=count;
alert("Book Returned");

}


function clearFields(){

document.getElementById("bookId").value="";
document.getElementById("title").value="";
document.getElementById("author").value="";
document.getElementById("department").value="";
document.getElementById("copies").value="";
document.getElementById("issueDate").value="";
document.getElementById("returnDate").value="";

}
function overdueAlert()
{
alert("Overdue email sent");
}