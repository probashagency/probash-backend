import bcrypt from "bcryptjs";
import config from "../../config";

export const hashPassword = (plain: string) => bcrypt.hash(plain, config.bcryptSaltRounds);
export const comparePassword = (plain: string, hash: string) => bcrypt.compare(plain, hash);
