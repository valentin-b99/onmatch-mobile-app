import 'package:flutter/material.dart';
import 'package:myapp/components/text_field_container.dart';

class MainInputField extends StatelessWidget {
  final ValueChanged<String> onChanged;
  final bool obscureText;

  const MainInputField({
    Key key,
    this.onChanged,
    this.obscureText = false,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return TextFieldContainer(
      child: TextField(
        obscureText: obscureText,
        onChanged: onChanged,
        decoration: InputDecoration(
          border: UnderlineInputBorder(
            borderSide: BorderSide(
              color: Colors.red,
            ),
          ),
        ),
      ),
    );
  }
}
