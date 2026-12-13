import profileJson from "../../content/profile.json";

export type LocalizedText = {
  id: string;
  en: string;
};

export interface ProfileData {
  name: string;
  role: LocalizedText;
  locationShort: string;
  locationCity: string;
  locationMeta: LocalizedText;
  coordinates: string;
  estLabel: string;
  sheetsLabel: string;
  experienceYears: string;
  experienceLabel: LocalizedText;
  openToWork: boolean;
  email: string;
  whatsappNumber: string;
  whatsappUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  cvPdfUrl: LocalizedText;
  domain: string;
  marqueeItems: string[];
  aboutHeadline: LocalizedText;
  aboutBio: LocalizedText;
  craftObject: {
    id: {
      peran: string;
      lokasi: string;
      spesialisasi: string[];
      status: string;
    };
    en: {
      role: string;
      location: string;
      specialties: string[];
      status: string;
    };
  };
  contactHeadline: LocalizedText;
  contactLead: LocalizedText;
}

const { $schema: _schema, ...profileData } = profileJson;
void _schema;

export const PROFILE_DATA: ProfileData = profileData;
