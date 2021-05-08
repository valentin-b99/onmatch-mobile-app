import 'package:flutter/material.dart';
import 'package:myapp/components/main_input_field.dart';
import 'package:myapp/constants.dart';

class CustomInputField extends StatelessWidget {
  final String text;
  final ValueChanged<String> onChanged;
  final bool obscureText;

  const CustomInputField({
    Key key,
    @required this.text,
    this.onChanged,
    this.obscureText = false,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 30),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.start,
            children: [
              Text(
                text,
                style: TextStyle(
                  fontWeight: FontWeight.bold,
                  color: kPrimaryTextColor,
                  fontSize: 18,
                ),
              ),
            ],
          ),
        ),
        MainInputField(
          onChanged: onChanged,
          obscureText: obscureText,
        ),
      ],
    );
  }
}
