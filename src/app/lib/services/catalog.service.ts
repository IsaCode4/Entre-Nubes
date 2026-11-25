import {
  catAnswerRepository,
  catActivityRepository,
  catEducationLevelRepository,
  catFirstUseTimingRepository,
  catGenderRepository,
  catHealthStatusRepository,
  catRiskRepository,
} from "@/app/lib/repositories/catalog.repository";

export const catalogService = {
  listGenders: () => catGenderRepository.findAll(),
  listAnswers: () => catAnswerRepository.findAll(),
  
  //modificar el servicio
  listActivities: () => catActivityRepository.findAll(),
  getActivity: (id: number) => catActivityRepository.findOne(id),
  updateActivity: (id: number, data: Parameters<typeof catActivityRepository.update>[1]) =>
    catActivityRepository.update(id, data),
  removeActivity: (id: number) => catActivityRepository.delete(id),

  listHealthStatuses: () => catHealthStatusRepository.findAll(),
  listRisks: () => catRiskRepository.findAll(),
  listEducationLevels: () => catEducationLevelRepository.findAll(),
  listFirstUseTimings: () => catFirstUseTimingRepository.findAll(),
};
