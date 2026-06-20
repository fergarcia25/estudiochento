<?php include('../config/functions.php');

if(!empty($_POST['nombre'])){
	$nombre = anti_hack('nombre',$_POST['nombre']);
}else{
	$nombre = '';
}

if(!empty($_POST['email'])){
	$email = anti_hack('email',$_POST['email']);
}else{
	$email = '';
}

if(!empty($_POST['telefono'])){
	$telefono = anti_hack('telefono',$_POST['telefono']);
}else{
	$telefono = '';
}

if(!empty($_POST['consulta'])){
	$consulta = anti_hack_textarea('consulta',$_POST['consulta']);
}else{
	$consulta = '';
}


if($nombre && $email && $consulta) {

//PHPmailer

		//$to = 'fer.garcia25@gmail.com';
		$to = 'consultas@estudiochento.com';
		$name = $nombre;
		$from = $email;
		$fromName = $nombre;
		
		require_once('../PHPMailer_5.2.1/class.phpmailer.php');
		
		$mail = new PHPMailer(); // defaults to using php "mail()"

/*
		//Luego tenemos que iniciar la validación por SMTP:
		$mail->IsSMTP();
		$mail->SMTPAuth = true;
		$mail->Host = "echento.ferozo.com"; // SMTP a utilizar. Por ej. smtp.elserver.com
		$mail->Username = "consultas@estudiochento.com"; // Correo completo a utilizar
		$mail->Password = "Pinky/44"; // Contraseña
		$mail->Port = 25; // Puerto a utilizar
*/
		//Con estas pocas líneas iniciamos una conexión con el SMTP. Lo que ahora deberíamos hacer, es configurar el mensaje a enviar, el //From, etc.
		$mail->From = "".$email.""; // Desde donde enviamos (Para mostrar)
		$mail->FromName = "Estudio Chento";

		//Estas dos líneas, cumplirían la función de encabezado (En mail() usado de esta forma: “From: Nombre <correo@dominio.com>”) de //correo.
		$mail->AddAddress($to); // Esta es la dirección a donde enviamos
		$mail->IsHTML(true); // El correo se envía como HTML
		$mail->Subject = "Nueva consulta"; // Este es el titulo del email.
		
		$body = '
		<body>
		<div style="padding:20px; width:600px;">
			<img src="http://www.estudiochento.com/images/logo.png" alt="Estudio Chento">
			<h3>Nueva consulta de '.utf8_decode($nombre).'</h3><br>
			<strong>Nombre:</strong> '.utf8_decode($nombre).' <br>
			<strong>Email:</strong> '.utf8_decode($email).' <br>
			<strong>Telefono:</strong> '.utf8_decode($telefono).' <br>
			<strong>Consulta:</strong><br />'.utf8_decode($consulta).'<br><br><br>
			<a href="mailto:'.$email.'" style="font-size:14px; padding: 15px; border: solid 1px #c2c2c2; border-radius: 10px; color: #666;">click aqui para respoder</a>
		</div>
		</body>
		';
		$mail->Body = $body; // Mensaje a enviar
		$exito = $mail->Send(); // Envía el correo.

		if(!empty($exito)) {
		?>
		  <span class="alert-success">Enviado! En breve nos pondremos en contacto. Muchas gracias</span>
          <script>
			  document.getElementById('contact-form').reset();
		  </script>
        <?php
		}
}else{ ?>
	<span style="color:#C00"><br />Por favor, completa tus datos correctamente.</span>
<?php 
} ?>