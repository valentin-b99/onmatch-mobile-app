import 'package:flutter/material.dart';
import 'package:myapp/components/rounded_button.dart';
import 'package:myapp/constants.dart';
import 'package:myapp/screens/Login/login_screen.dart';
import 'package:myapp/screens/Welcome/components/background.dart';
import 'package:flutter_svg/flutter_svg.dart';

class Body extends StatelessWidget {
  const Body({
    Key key,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    Size size = MediaQuery.of(context).size;
    return Background(
      child: SingleChildScrollView(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: <Widget>[
            SvgPicture.asset(
              'assets/icons/logo.svg',
              width: size.width * 0.70,
            ),
            SizedBox(height: size.height * 0.02),
            SvgPicture.asset(
              'assets/icons/OnMatch.svg',
              width: size.width * 0.45,
            ),
            SizedBox(height: size.height * 0.1),
            Text(
              'Bienvenue',
              style: TextStyle(
                color: Colors.white,
                fontSize: 38,
                fontWeight: FontWeight.bold,
                fontFamily: 'Poppins',
              ),
            ),
            SizedBox(height: size.height * 0.2),
            RoundedButton(
              text: "Se connecter",
              textStyle: TextStyle(
                color: kPrimaryColor,
                fontFamily: 'Poppins',
                fontSize: 18,
                fontWeight: FontWeight.bold,
              ),
              press: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(
                    builder: (context) {
                      return LoginScreen();
                    },
                  ),
                );
              },
            ),
            RoundedButton(
              text: "S'enregistrer",
              textStyle: TextStyle(
                color: kPrimaryColor,
                fontFamily: 'Poppins',
                fontSize: 18,
                fontWeight: FontWeight.bold,
              ),
              press: () {},
            )
          ],
        ),
      ),
    );
  }
}
