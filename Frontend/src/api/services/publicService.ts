import { apiClient, USE_MOCK_API } from '../client';
import { API_ENDPOINTS } from '../endpoints';
import { MOCK_ACADEMIC_PROGRAMS, MOCK_NEWS_BULLETIN } from '../../mocks/publicMocks';
import {
  AcademicProgram,
  AdmissionInquiryPayload,
  AdmissionInquiryResponse,
  NewsBulletinItem,
} from '../../types/public.types';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const publicService = {
  async getAcademicCatalog(): Promise<AcademicProgram[]> {
    if (USE_MOCK_API) {
      await delay(150);
      return MOCK_ACADEMIC_PROGRAMS;
    }
    const { data } = await apiClient.get<AcademicProgram[]>(
      API_ENDPOINTS.PUBLIC.ACADEMIC_CATALOG
    );
    return data;
  },

  async getNewsBulletin(): Promise<NewsBulletinItem[]> {
    if (USE_MOCK_API) {
      await delay(150);
      return MOCK_NEWS_BULLETIN;
    }
    const { data } = await apiClient.get<NewsBulletinItem[]>(
      API_ENDPOINTS.PUBLIC.NEWS_BULLETIN
    );
    return data;
  },

  async submitAdmissionInquiry(
    payload: AdmissionInquiryPayload
  ): Promise<AdmissionInquiryResponse> {
    if (USE_MOCK_API) {
      await delay(650);
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      return {
        referenceId: `CW-ADM-2027-${randomSuffix}`,
        submittedAt: new Date().toISOString(),
        status: 'RECEIVED',
        nextStepMessage:
          'Our Admissions Office at Victoria Island Campus has logged your inquiry and sent the prospectus & entrance schedule to your email.',
      };
    }

    const { data } = await apiClient.post<AdmissionInquiryResponse>(
      API_ENDPOINTS.PUBLIC.ADMISSION_INQUIRY,
      payload
    );
    return data;
  },
};
