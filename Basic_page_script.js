var change = document.getElementById("style_btn");

var isAppLied = false;

change.addEventListener("click", function(){
	if (isAppLied == false){
		document.getElementById("body").style.background = "white";
		isAppLied = true;
	}
	else{
		document.getElementById("body").style.background = "#26355D";
		isAppLied = false;
	}
});
