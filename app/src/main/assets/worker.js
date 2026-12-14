importScripts('occt-import-js.js');
let occtP = null;
onmessage = async (ev) => {
  try {
    if (!occtP) {
      postMessage({ type: 'status', text: 'Çözümleyici (OpenCascade) yükleniyor…' });
      occtP = occtimportjs({ locateFile: (p) => p });
    }
    const occt = await occtP;
    postMessage({ type: 'status', text: 'Dosya çözümleniyor…' });
    const { format, buffer, quality } = ev.data;
    const params = { linearUnit: 'millimeter', linearDeflectionType: 'bounding_box_ratio',
      linearDeflection: quality, angularDeflection: 0.5 };
    const r = occt.ReadFile(format, new Uint8Array(buffer), params);
    if (!r || !r.success) { postMessage({ type: 'error', text: 'OpenCascade dosyayı okuyamadı. Dosya bozuk ya da desteklenmeyen bir STEP sürümü olabilir. CAD programından AP214 ya da AP203 olarak yeniden dışa aktarmayı deneyin.' }); return; }
    const transfer = [];
    const meshes = r.meshes.map((m) => {
      const pos = new Float32Array(m.attributes.position.array);
      const nor = m.attributes.normal ? new Float32Array(m.attributes.normal.array) : null;
      const idx = new Uint32Array(m.index.array);
      transfer.push(pos.buffer, idx.buffer); if (nor) transfer.push(nor.buffer);
      return { name: m.name || '', color: m.color || null, pos, nor, idx,
        faces: (m.brep_faces || []).map((f) => [f.first, f.last, f.color]) };
    });
    postMessage({ type: 'done', root: r.root, meshes }, transfer);
  } catch (e) {
    const m = String(e && e.message ? e.message : e); postMessage({ type: 'error', text: /memory|alloc|abort/i.test(m) ? 'Dosya bu cihazın tarayıcı belleği için çok büyük olabilir (' + m + '). Bilgisayarda deneyin ya da kaliteyi Kaba yapın.' : 'Hata: ' + m });
  }
};
