import 'package:flutter/material.dart';
import 'package:myapp/components/top_circle.dart';

class Background extends StatelessWidget {
  final Widget child;

  const Background({
    Key key,
    @required this.child,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Container(
      child: Stack(
        alignment: Alignment.center,
        children: <Widget>[
          TopCircle(
            text: "Bon retour",
          ),
          child,
        ],
      ),
    );
  }
}
