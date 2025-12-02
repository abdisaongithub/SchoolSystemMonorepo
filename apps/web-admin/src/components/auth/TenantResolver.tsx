import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setTenant } from '../../store/authSlice';

const TenantResolver = ({ children }: { children: React.ReactNode }) => {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const tenant = searchParams.get('tenant');

  useEffect(() => {
    if (tenant) {
      dispatch(setTenant(tenant));
    }
  }, [tenant, dispatch]);

  return <>{children}</>;
};

export default TenantResolver;
