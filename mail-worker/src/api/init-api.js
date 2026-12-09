import app from '../hono/hono';
import { dbInit } from '../init/init';
import settingService from '../service/setting-service';

app.get('/init/:secret', (c) => {
	return dbInit.init(c);
})

app.get('/test/domain', async (c) => {
	const setting = await settingService.query(c);
	return c.json({
		domain: c.env.domain,
		domainType: typeof c.env.domain,
		settingDomainList: setting.domainList,
		allInternal: Array.isArray(setting.domainList) && setting.domainList.includes('@rx98.qzz.io')
	});
});
