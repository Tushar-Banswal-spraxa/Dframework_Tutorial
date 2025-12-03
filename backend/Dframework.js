import Framework from '@durlabh/dframework/Framework';
import BusinessBaseObjectsRouter from '@durlabh/dframework/business/business-objects';
import appConfig from '@durlabh/dframework/appConfig';
import BusinessBase from '@durlabh/dframework/business/business-base';

const initFramework = async () => {
    const instance = new Framework({ clientOptions: {} });
    await instance.setSql(appConfig.sql);
    BusinessBase.businessObject = instance;
};

const addBaseRoutes = (router, controllers) => {
    new BusinessBaseObjectsRouter(router, controllers);
}

export { initFramework, addBaseRoutes, appConfig };