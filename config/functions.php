<?php
function anti_hack($name, $variable){
	
	$variable = str_replace ( ")" , "" , $variable);
	$variable = str_replace ( "(" , "" , $variable);
	$variable = str_replace ( "/" , "" , $variable);
	$variable = str_replace ( "=" , "" , $variable);
	$variable = str_replace ( "'" , "" , $variable);
	$variable = str_replace ( "$" , "" , $variable);
	$variable = str_replace ( ";" , "" , $variable);
	$variable = str_replace ( "&" , "" , $variable);
	$variable = str_replace ( "#" , "" , $variable);
	$variable = str_replace ( "?" , "" , $variable);
	$variable = str_replace ( "%" , "" , $variable);
	$variable = str_replace ( "<" , "" , $variable);
	$variable = str_replace ( ">" , "" , $variable);
	
	return $GLOBALS[$name] = $variable;
}

function anti_hack_textarea($name, $variable){
	
	$variable = str_replace ( "/" , "" , $variable);
	$variable = str_replace ( "=" , "" , $variable);
	$variable = str_replace ( "'" , "" , $variable);
	$variable = str_replace ( "$" , "" , $variable);
	$variable = str_replace ( ";" , "." , $variable);
	$variable = str_replace ( "&" , "" , $variable);
	$variable = str_replace ( "#" , "" , $variable);
	$variable = str_replace ( "<" , "" , $variable);
	$variable = str_replace ( ">" , "" , $variable);

	
	return $GLOBALS[$name] = $variable;
}

function anti_hack_number($name, $variable){

	if($variable){
		if(!is_numeric($variable)){
			exit();
		}  
	}
}

function get_fecha($fecha){
	
	$fechaGet = date("d/m/Y - h:m:s", strtotime($fecha));
	return $fechaGet;
}
?>