import 'package:flutter/material.dart';
import 'package:myapp/constants.dart';

class TopCircle extends StatelessWidget {
  const TopCircle({
    Key key,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Positioned(
      child: ClipOval(
        clipper: MyOvalClipper(),
        child: Container(
          decoration: BoxDecoration(
            gradient: LinearGradient(
              begin: Alignment.topCenter,
              end: Alignment.bottomCenter,
              colors: [
                kPrimaryDarkColor,
                kPrimaryLightColor,
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class MyOvalClipper extends CustomClipper<Rect> {
  @override
  Rect getClip(Size size) {
    return Rect.fromLTWH(-190, -140, 680, 500);
  }

  @override
  bool shouldReclip(covariant CustomClipper<Rect> oldClipper) {
    return false;
  }
}
