import { useDispatch, useSelector } from 'react-redux';

// TODO: create typed hooks:
//   export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
//   export const useAppSelector = useSelector.withTypes<RootState>();
// (import the types from './store')
export const useAppDispatch = useDispatch;
export const useAppSelector = useSelector;
