function f1()
{
	var name=document.getElementById("t1").value;
	if(name=="")
	{
		alert("please enter your name:");
		return false;
	}
	return true;
}

function f2()
{
	var phno=document.getElementById("t2").value;
	if(phno.lenght==10)
	{
		alert("please enter your valid phone number:");
		return false;
	}
	return true;
}

function f3()
{
	var pswd=document.getElementById("t3").value;
	var psd1=/[a-z]+[A-z]?/g;
	var psd2=/[0-9]+/g;
	if(pswd.lenght<8)
	{
		alert("password is to weak:");
		return false;
	}
	if(!pswd.match(psd1))
	{
		alert("password should contain atleast one alphabet");
		return false;
}
if (!pswd.match(psd2)) {
	alert("password should contain 1 number:");
	return false
}
return true;
}

function end()
{
	if(f1() && f2() && f3())
		confirm("thank you \n your acc has been created");
}

function confirmInput(){
	alert("Hello! you will now be redirected to doggie websit");
}