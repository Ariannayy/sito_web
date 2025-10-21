$("document").ready(function(){
	
	/**Link*/
	$("#whyC").click(function(){
		document.location.href = "./contatti.html";
	});
	
	/* FUNZIONE CHATBOX */
	/** Link codice: https://codepen.io/shivapandey/pen/dWdRYM **/
	$(function() {
		var INDEX = 0; 
		$("#chat-submit").click(function(e) {
		e.preventDefault();
		var msg = $("#chat-input").val(); 
		if(msg.trim() == ''){
			return false;
		}
		generate_message(msg, 'self');
		var buttons = [
			{
			name: 'Existing User',
			value: 'existing'
			},
			{
			name: 'New User',
			value: 'new'
			}
		];
		setTimeout(function() {      
			generate_message(msg, 'user');  
		}, 1000)
	});
  
	function generate_message(msg, type) {
		INDEX++;
		var str="";
		str += "<div id='cm-msg-"+INDEX+"' class=\"chat-msg "+type+"\">";
		str += "          <span class=\"msg-avatar\">";
		str += "            <img src=\"..\/img\/avatar.png\">";
		str += "          <\/span>";
		str += "          <div class=\"cm-msg-text\">";
		str += msg;
		str += "          <\/div>";
		str += "        <\/div>";
		$(".chat-logs").append(str);
		$("#cm-msg-"+INDEX).hide().fadeIn(300);
		if(type == 'self'){
			$("#chat-input").val(''); 
		}    
		$(".chat-logs").stop().animate({ scrollTop: $(".chat-logs")[0].scrollHeight}, 1000);    
	}  
  
	function generate_button_message(msg, buttons){    
		INDEX++;
		var btn_obj = buttons.map(function(button) {
		   return  "              <li class=\"button\"><a href=\"javascript:;\" class=\"btn btn-primary chat-btn\" chat-value=\""+button.value+"\">"+button.name+"<\/a><\/li>";
		}).join('');
		var str="";
		str += "<div id='cm-msg-"+INDEX+"' class=\"chat-msg user\">";
		str += "          <span class=\"msg-avatar\">";
		str += "            <img src=\"https:\/\/image.crisp.im\/avatar\/operator\/196af8cc-f6ad-4ef7-afd1-c45d5231387c\/240\/?1483361727745\">";
		str += "          <\/span>";
		str += "          <div class=\"cm-msg-text\">";
		str += msg;
		str += "          <\/div>";
		str += "          <div class=\"cm-msg-button\">";
		str += "            <ul>";   
		str += btn_obj;
		str += "            <\/ul>";
		str += "          <\/div>";
		str += "        <\/div>";
		$(".chat-logs").append(str);
		$("#cm-msg-"+INDEX).hide().fadeIn(300);   
		$(".chat-logs").stop().animate({ scrollTop: $(".chat-logs")[0].scrollHeight}, 1000);
		$("#chat-input").attr("disabled", true);
	}
  
	$(document).delegate(".chat-btn", "click", function() {
		var value = $(this).attr("chat-value");
		var name = $(this).html();
		$("#chat-input").attr("disabled", false);
		generate_message(name, 'self');
	})
    $("#chat-circle").click(function() {    
		$("#chat-circle").toggle('scale');
		$(".chat-box").toggle('scale');
	})
    $(".chat-box-toggle").click(function() {
		$("#chat-circle").toggle('scale');
		$(".chat-box").toggle('scale');
	})
	});
	
	/* HOVER PORTFOLIO */
	$("#span1").css("display", "none");
	$(".mouse-dir-effect").mouseover(function(){  
		switch($(this).attr("id")) {
			case "hover1":
			var span = "#span1"
			var titolo = "Esempio Sito 1"; 
			var left = "2.5%"
			break;
			case "hover2":
			var span = "#span2"
			var titolo = "Esempio Sito 2"; 
			var left = "35.2%"
			break;
			case "hover3":
			var span = "#span3"
			var titolo = "Esempio Sito 3";
			var left = "68%"		
			break;
			case "hover4":
			var span = "#span4"
			var titolo = "Esempio Sito 4";
			var left = "2.5%"
			var mtop = "1.5%"
			break;
			case "hover5":
			var span = "#span5"
			var titolo = "Esempio Sito 5";
			var left = "35"		
			var mtop = "1.5%"
			break;
			case "hover6":
			var span = "#span6"
			var titolo = "Esempio Sito 6";
			var left = "67.5"	
			var mtop = "1.5%"		
			break;
			case "hover7":
			var span = "#span7"
			var titolo = "Esempio Sito 7";
			var left = "2.5%"
			var mtop = "3%"			
			break;
			case "hover8":
			var span = "#span8"
			var titolo = "Esempio Sito 8";
			var left = "35.2%"
			var mtop = "3%"			
			break;
			case "hover9":
			var span = "#span9"
			var titolo = "Esempio Sito 9";
			var left = "68%"
			var mtop = "3%"			
			break;
			default:
			var span = "";
			var titolo = "";
			var left="";
			var mtop="";
			break;
		}
		$(span).html(titolo);
		$(span).css("left",left);
		$(span).css("margin-top", mtop);
		$(span).css("opacity","0.7");
		$(span).css("backgroundColor", "rgb(108, 99, 255)");
		$(span).css("display", "block");
		$(span).css("cursor","pointer")
		if($(window).width() < 1100) {
			$(span).css("margin-top", "80%");	
		} 
		$(".mouse-dir-effect").mouseout(function(){  
			$(span).css("display", "none");
		});
	});
	
});
  
