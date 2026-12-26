class Definer{
    /* general errors */
  static gereral_err1 = "att: something went wrong!";
  static gereral_err2 = "att: there is no data with that params!";
  static gereral_err3 = "att: file upload error!";
  /* member auth related errors */
  static auth_err2 = "att: json web token creation error";
  static id_err = "att: no member with that mb_nick!";
  static auth_err4 = "att: your credentials do not match!";
  static auth_err5 = "att: you are not authenticated!";


  /* product related errors */
  static product_err1 = "att: product creation failed!";

  /* order related errors */
  static order_err1 = "att: order creation is failed1!";
  static order_err2 = "att: order item creation is failed!";
  static order_err3 = "att: no order with that params exist!";

  /* follow related errors */
  static follow_err1 = "att: self subscription is denied!";
  static follow_err2 = "att: new follow subscription is failed!";
  static follow_err3 = "att: no follow data found!";

  /* event related errors */
  static event_err1 = "att: event creation failed!";

  /* customer related errors */
  static customer_err1 = "att: customer creation failed!";
  /* comment related errors */
  static comment_err1 = "att: comment creation failed!";
  static comment_err2 = "att: replied comment creation failed!";

  /* db related errors */
  static mongo_validation_err1 = "att: mongodb validation failed!";
}

export {Definer};