import { describe, expect, test } from 'bun:test';
import { join } from 'node:path';
import { extractRoutesForService, extractServiceSurface } from './extract-service-routes.ts';
import { pruneGeneratedMarkdown } from './prune-generated-docs.ts';

describe('extractRoutesForService', () => {
  test('extracts scheduler routes including shared v1 locations', async () => {
    const routes = await extractRoutesForService('cloud-scheduler');

    expect(routes.length).toBeGreaterThan(5);
    expect(routes.some(route => route.id === 'scheduler.jobs.create')).toBe(true);
    expect(routes.some(route => route.path === '/v1/projects/:project/locations')).toBe(true);
  });

  test('extracts secret manager create and get routes plus shared locations', async () => {
    const routes = await extractRoutesForService('secret-manager');
    const ids = routes.map(route => route.id);

    expect(ids).toContain('projects.secrets.create');
    expect(ids).toContain('projects.locations.secrets.create');
    expect(ids).toContain('projects.secrets.get');
    expect(ids).toContain('projects.locations.secrets.get');
    expect(ids).toContain('locations.list');
    expect(routes.some(route => route.path === '/v1/projects/:project/locations')).toBe(true);
  });

  test('cloud storage registers no gRPC methods', async () => {
    const surface = await extractServiceSurface('cloud-storage');

    expect(surface.grpc).toEqual([]);
    expect(surface.routes.some(route => route.id === 'storage.buckets.get')).toBe(true);
  });

  test('registered gRPC methods omit UNIMPLEMENTED stubs and keep StreamingPull', async () => {
    const tasks = await extractServiceSurface('cloud-tasks');
    const pubsub = await extractServiceSurface('pubsub');
    const secrets = await extractServiceSurface('secret-manager');

    expect(tasks.grpc.map(method => method.rpc)).toContain('ListQueues');
    expect(tasks.grpc.map(method => method.rpc)).not.toContain('GetIamPolicy');
    expect(tasks.grpc.every(method => method.routes.length > 0)).toBe(true);

    expect(
      pubsub.grpc.filter(method => method.routes.length === 0).map(method => method.rpc)
    ).toEqual(['StreamingPull']);
    expect(pubsub.grpc.map(method => method.rpc)).toContain('Publish');

    expect(secrets.grpc.map(method => method.rpc).sort()).toEqual([
      'AccessSecretVersion',
      'AddSecretVersion',
      'CreateSecret',
      'GetSecret',
      'GetSecretVersion',
    ]);
  });

  test('throws when a registry service has no route extractor', async () => {
    await expect(extractRoutesForService('unknown-service')).rejects.toThrow(
      'No route extractor registered for service "unknown-service"'
    );
  });
});

describe('pruneGeneratedMarkdown', () => {
  test('removes markdown files for services no longer in the registry', async () => {
    const directory = join(import.meta.dir, '.tmp-prune-test');
    await Bun.$`mkdir -p ${directory}`.quiet();
    await Bun.write(join(directory, 'cloud-tasks.md'), '# old');
    await Bun.write(join(directory, 'retired-service.md'), '# stale');
    await Bun.write(join(directory, 'index.md'), '# index');

    const removed = await pruneGeneratedMarkdown(directory, new Set(['cloud-tasks']), {
      keepIndex: true,
    });

    expect(removed.some(path => path.endsWith('retired-service.md'))).toBe(true);
    expect(await Bun.file(join(directory, 'cloud-tasks.md')).exists()).toBe(true);
    expect(await Bun.file(join(directory, 'index.md')).exists()).toBe(true);
    expect(await Bun.file(join(directory, 'retired-service.md')).exists()).toBe(false);

    await Bun.$`rm -rf ${directory}`.quiet();
  });
});
