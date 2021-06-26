import 'package:flutter/material.dart';
import 'package:myapp/screens/Welcome/welcome_screen.dart';

void main() {
  runApp(MyApp());
}

class MyApp extends StatelessWidget {
  // This widget is the root of your application.
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'OnMatch',
      theme: ThemeData(
        fontFamily: 'Poppins',
      ),
      home: WelcomeScreen(),
    );
  }
}
