export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  image: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
