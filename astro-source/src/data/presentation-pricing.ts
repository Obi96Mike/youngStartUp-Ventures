import presentation from './vsw27-presentation.json';

// A null allocation is unpublished. Set remainingPlaces to 0 when a stage fills.
export const availablePackages = presentation.packages.filter(
  ({ remainingPlaces }) => remainingPlaces === null || remainingPlaces > 0
);
export const presentationSteps = presentation.steps;
