/**
 * Propiedad datos_login recibida en el token MyMed / SERMAS
 */
export interface SermasDatosLogin {
  cias?: string;
  cpf?: string;
  identificador?: string;
  num_colegiado?: string;
  codProvincia?: string;
  login?: string;
  nombre?: string;
  apellidos?: string;
  centro?: string;
  perfil?: string;
  [key: string]: any; // Permite propiedades adicionales del token sin romper compilación
}

/**
 * Objeto estándar de sesión de usuario de Historia Clínica / HN
 */
export interface HNSessionUserDataRS {
  id: string;
  login: string;
  userName: string;
  accessOptions?: any[];
  role?: any;
  center?: any;
  organization?: any;
  careLine?: any;
  unit?: any;
  scope?: any;
  hnrole?: any;
  idPatientLogged?: string;
  aud?: string;
  permissions?: string[];
  hasStandaloneHeader?: boolean;
  birthday?: string;
  gender?: string;
  lastConnection?: string;
}

/**
 * Extensión específica del objeto de sesión para SERMAS
 */
export interface SermasHNSessionUserDataRS extends HNSessionUserDataRS {
  cias: string;
  cpf: string;
  identificador: string;
  num_colegiado: string;
  datos_login: SermasDatosLogin;
  codProvincia: string;
}
