import { Joi, Segments } from "celebrate";

export const registerUserSchema  = {
  [Segments.BODY]: Joi.object({
    username: Joi.string().trim(true),
    email: Joi.string().email().trim(true).required(),
    password: Joi.string().min(8).required(),
  })
};

export const loginUserSchema = {
  [Segments.BODY]: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),
};

