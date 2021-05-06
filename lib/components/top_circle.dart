import 'package:flutter/material.dart';
import 'package:flutter_svg/svg.dart';
import 'package:myapp/constants.dart';

class TopCircle extends StatelessWidget {
  final String text;
  const TopCircle({
    Key key,
    @required this.text,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    Size size = MediaQuery.of(context).size;
    return Stack(
      children: <Widget>[
        Positioned(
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
        ),
        Positioned(
          top: size.height * 0.08,
          left: size.width * 0.06,
          child: Icon(
            Icons.arrow_back_ios_rounded,
            size: 25,
            color: kSecondaryTextColor,
          ),
        ),
        Positioned(
          top: size.height * 0.18,
          left: size.width * 0.06,
          child: SvgPicture.asset(
            "assets/icons/OnMatch.svg",
            width: size.width * 0.6,
          ),
        ),
        Positioned(
          top: size.height * 0.24,
          left: size.width * 0.06,
          child: Text(
            text,
            style: TextStyle(
              color: kSecondaryTextColor,
              fontSize: 36,
              fontWeight: FontWeight.bold,
            ),
          ),
        )
      ],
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
