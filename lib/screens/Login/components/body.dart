import 'package:flutter/material.dart';
import 'package:myapp/components/main_input_field.dart';
import 'package:myapp/components/rounded_button.dart';
import 'package:myapp/constants.dart';
import 'package:myapp/screens/Login/components/background.dart';

class Body extends StatelessWidget {
  const Body({
    Key key,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    Size size = MediaQuery.of(context).size;
    return Background(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: <Widget>[
          SizedBox(height: size.height * 0.35),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 30),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.start,
              children: [
                Text(
                  "Email",
                  style: TextStyle(
                    fontWeight: FontWeight.bold,
                    color: kPrimaryTextColor,
                    fontSize: 18,
                  ),
                ),
              ],
            ),
          ),
          MainInputField(),
          SizedBox(height: size.height * 0.02),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 30),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.start,
              children: [
                Text(
                  "Mot de passe",
                  style: TextStyle(
                    fontWeight: FontWeight.bold,
                    color: kPrimaryTextColor,
                    fontSize: 18,
                  ),
                ),
              ],
            ),
          ),
          MainInputField(),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 30, vertical: 10),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.end,
              children: [
                Text(
                  "Mot de passe oublié ?",
                  style: TextStyle(
                    fontWeight: FontWeight.bold,
                    color: kPrimaryColor,
                    fontSize: 13,
                  ),
                ),
              ],
            ),
          ),
          SizedBox(height: size.height * 0.1),
          RoundedButton(
            text: "Se connecter",
            color: kPrimaryColor,
            textStyle: TextStyle(
              color: Colors.white,
              fontWeight: FontWeight.bold,
              fontSize: 18,
            ),
          ),
          SizedBox(height: size.height * 0.02),
          Text(
            "Pas encore enregistré ?",
            style: TextStyle(
              color: kPrimaryColor,
              fontWeight: FontWeight.bold,
              fontSize: 18,
            ),
          )
        ],
      ),
    );
  }
}
