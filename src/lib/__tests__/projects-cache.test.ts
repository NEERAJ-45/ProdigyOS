import { describe, it, expect, vi, afterEach } from 'vitest';
import { stripProjectBlobs, saveProjectsCache } from '../projects-cache';

describe('stripProjectBlobs', () => {
  it('drops blob fields but keeps project metadata', () => {
    const input = [
      {
        id: 'p-1',
        name: 'Samundar',
        status: 'IN_PROGRESS',
        technologies: ['next', 'mongo'],
        architectureImage: 'data:image/png;base64,AAAA',
        docs: [{ name: 'spec.pdf', url: 'data:application/pdf;base64,BBBB' }],
      },
    ];

    const [out] = stripProjectBlobs(input);

    expect(out).not.toHaveProperty('architectureImage');
    expect(out).not.toHaveProperty('docs');
    expect(out).toMatchObject({
      id: 'p-1',
      name: 'Samundar',
      status: 'IN_PROGRESS',
      technologies: ['next', 'mongo'],
    });
  });
});

describe('saveProjectsCache', () => {
  afterEach(() => vi.restoreAllMocks());

  it('writes the full payload when it fits', () => {
    const setItem = vi.spyOn(Storage.prototype, 'setItem');

    saveProjectsCache([{ id: 'p-1', name: 'X', architectureImage: 'data:ok' }]);

    expect(setItem).toHaveBeenCalledTimes(1);
  });

  it('retries without blobs when the full write exceeds quota', () => {
    const setItem = vi.spyOn(Storage.prototype, 'setItem');
    setItem.mockImplementationOnce(() => {
      throw new DOMException('quota', 'QuotaExceededError');
    });

    saveProjectsCache([
      { id: 'p-1', name: 'X', architectureImage: 'data:big', docs: [] },
    ]);

    expect(setItem).toHaveBeenCalledTimes(2);
    const written = JSON.parse(setItem.mock.calls[1][1] as string);
    expect(written[0]).toMatchObject({ id: 'p-1', name: 'X' });
    expect(written[0].architectureImage).toBeUndefined();
    expect(written[0].docs).toBeUndefined();
  });

  it('never throws when both writes fail', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('quota', 'QuotaExceededError');
    });

    expect(() => saveProjectsCache([{ id: 'p-1' }])).not.toThrow();
  });
});
