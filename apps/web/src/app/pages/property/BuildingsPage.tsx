import { useEffect, useState } from 'react';
import { apiService, Building, Consortium, CreateBuildingDto, UpdateBuildingDto } from '../../services/api.service';

export function BuildingsPage() {
  const [buildings, setBuildings] = useState<Building[]>([]);
  const [consortiums, setConsortiums] = useState<Consortium[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingBuilding, setEditingBuilding] = useState<Building | null>(null);
  const [createForm, setCreateForm] = useState<CreateBuildingDto>({
    consortiumId: '',
    name: '',
    address: '',
  });
  const [updateForm, setUpdateForm] = useState<UpdateBuildingDto>({});

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [buildingsData, consortiumsData] = await Promise.all([
        apiService.getBuildings(),
        apiService.getConsortiums()
      ]);
      setBuildings(buildingsData);
      setConsortiums(consortiumsData.data);
      setError(null);
    } catch (err) {
      setError('Error loading data: ' + (err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBuilding = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiService.createBuilding(createForm);
      setCreateForm({
        consortiumId: '',
        name: '',
        address: '',
      });
      setShowCreateForm(false);
      await loadData();
    } catch (err) {
      setError('Error creating building: ' + (err as Error).message);
    }
  };

  const handleUpdateBuilding = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBuilding) return;

    try {
      await apiService.updateBuilding(editingBuilding.id, updateForm);
      setEditingBuilding(null);
      setUpdateForm({});
      await loadData();
    } catch (err) {
      setError('Error updating building: ' + (err as Error).message);
    }
  };

  const startEdit = (building: Building) => {
    setEditingBuilding(building);
    setUpdateForm({
      name: building.name,
      address: building.address,
    });
  };

  const getConsortiumName = (consortiumId: string) => {
    const consortium = consortiums.find(c => c.id === consortiumId);
    return consortium ? consortium.name : 'Unknown';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-lg">Loading buildings...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-gray-900">Edificios</h1>
              <button
                onClick={() => setShowCreateForm(!showCreateForm)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                {showCreateForm ? 'Cancelar' : 'Agregar Edificio'}
              </button>
            </div>

            {error && (
              <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            {showCreateForm && (
              <div className="mb-6 bg-gray-50 p-4 rounded-lg">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Crear Nuevo Edificio</h2>
                <form onSubmit={handleCreateBuilding} className="space-y-4">
                  <div>
                    <label htmlFor="consortiumId" className="block text-sm font-medium text-gray-700">
                      Consorcio
                    </label>
                    <select
                      id="consortiumId"
                      value={createForm.consortiumId}
                      onChange={(e) => setCreateForm({ ...createForm, consortiumId: e.target.value })}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                      required
                    >
                      <option value="">Seleccionar consorcio</option>
                      {consortiums.map(consortium => (
                        <option key={consortium.id} value={consortium.id}>{consortium.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                      Nombre
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={createForm.name}
                      onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                      Dirección
                    </label>
                    <input
                      type="text"
                      id="address"
                      value={createForm.address}
                      onChange={(e) => setCreateForm({ ...createForm, address: e.target.value })}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  <div className="flex space-x-3">
                    <button
                      type="submit"
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                    >
                      Crear Edificio
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCreateForm(false)}
                      className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-md text-sm font-medium"
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              </div>
            )}

            {editingBuilding && (
              <div className="mb-6 bg-blue-50 p-4 rounded-lg">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Editar Edificio</h2>
                <form onSubmit={handleUpdateBuilding} className="space-y-4">
                  <div>
                    <label htmlFor="edit-name" className="block text-sm font-medium text-gray-700">
                      Nombre
                    </label>
                    <input
                      type="text"
                      id="edit-name"
                      value={updateForm.name || ''}
                      onChange={(e) => setUpdateForm({ ...updateForm, name: e.target.value })}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-address" className="block text-sm font-medium text-gray-700">
                      Dirección
                    </label>
                    <input
                      type="text"
                      id="edit-address"
                      value={updateForm.address || ''}
                      onChange={(e) => setUpdateForm({ ...updateForm, address: e.target.value })}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="flex space-x-3">
                    <button
                      type="submit"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                    >
                      Actualizar Edificio
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingBuilding(null)}
                      className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-md text-sm font-medium"
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Nombre
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Consorcio
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Dirección
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Creado
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {buildings.map((building) => (
                    <tr key={building.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {building.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {getConsortiumName(building.consortiumId)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {building.address}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(building.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button
                          onClick={() => startEdit(building)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          Editar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {buildings.length === 0 && !loading && (
              <div className="text-center py-8">
                <p className="text-gray-500">No se encontraron edificios.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
