import React, { useEffect, useState } from 'react';
import { apiService, Consortium, CreateConsortiumDto, UpdateConsortiumDto } from '../../services/api.service';

export const ConsortiumsPage: React.FC = () => {
  const [consortiums, setConsortiums] = useState<Consortium[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingConsortium, setEditingConsortium] = useState<Consortium | null>(null);
  const [createForm, setCreateForm] = useState<CreateConsortiumDto>({
    name: '',
    currency: 'ARS',
    cuit: '',
    address: '',
  });
  const [updateForm, setUpdateForm] = useState<UpdateConsortiumDto>({});

  const currencies = [
    { value: 'ARS', label: 'Peso Argentino (ARS)' },
    { value: 'USD', label: 'Dólar Estadounidense (USD)' },
  ];

  useEffect(() => {
    loadConsortiums();
  }, []);

  const loadConsortiums = async () => {
    try {
      setLoading(true);
      const response = await apiService.getConsortiums();
      setConsortiums(response.data);
      setError(null);
    } catch (err) {
      setError('Error loading consortiums: ' + (err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateConsortium = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiService.createConsortium(createForm);
      setCreateForm({ name: '', currency: 'ARS', cuit: '', address: '' });
      setShowCreateForm(false);
      await loadConsortiums();
    } catch (err) {
      setError('Error creating consortium: ' + (err as Error).message);
    }
  };

  const handleUpdateConsortium = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingConsortium) return;
    
    try {
      await apiService.updateConsortium(editingConsortium.id, updateForm);
      setEditingConsortium(null);
      setUpdateForm({});
      await loadConsortiums();
    } catch (err) {
      setError('Error updating consortium: ' + (err as Error).message);
    }
  };

  const startEdit = (consortium: Consortium) => {
    setEditingConsortium(consortium);
    setUpdateForm({
      name: consortium.name,
      currency: consortium.currency,
      cuit: consortium.cuit || '',
      address: consortium.address || '',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-lg">Loading consortiums...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-gray-900">Consorcios</h1>
              <button
                onClick={() => setShowCreateForm(!showCreateForm)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                {showCreateForm ? 'Cancelar' : 'Agregar Consorcio'}
              </button>
            </div>

            {error && (
              <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            {showCreateForm && (
              <div className="mb-6 bg-gray-50 p-4 rounded-lg">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Crear Nuevo Consorcio</h2>
                <form onSubmit={handleCreateConsortium} className="space-y-4">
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
                    <label htmlFor="currency" className="block text-sm font-medium text-gray-700">
                      Moneda
                    </label>
                    <select
                      id="currency"
                      value={createForm.currency}
                      onChange={(e) => setCreateForm({ ...createForm, currency: e.target.value })}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      {currencies.map(currency => (
                        <option key={currency.value} value={currency.value}>{currency.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cuit" className="block text-sm font-medium text-gray-700">
                      CUIT (opcional)
                    </label>
                    <input
                      type="text"
                      id="cuit"
                      value={createForm.cuit}
                      onChange={(e) => setCreateForm({ ...createForm, cuit: e.target.value })}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                      Dirección (opcional)
                    </label>
                    <input
                      type="text"
                      id="address"
                      value={createForm.address}
                      onChange={(e) => setCreateForm({ ...createForm, address: e.target.value })}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="flex space-x-3">
                    <button
                      type="submit"
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                    >
                      Crear Consorcio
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

            {editingConsortium && (
              <div className="mb-6 bg-blue-50 p-4 rounded-lg">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Editar Consorcio</h2>
                <form onSubmit={handleUpdateConsortium} className="space-y-4">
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
                    <label htmlFor="edit-currency" className="block text-sm font-medium text-gray-700">
                      Moneda
                    </label>
                    <select
                      id="edit-currency"
                      value={updateForm.currency || ''}
                      onChange={(e) => setUpdateForm({ ...updateForm, currency: e.target.value })}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      {currencies.map(currency => (
                        <option key={currency.value} value={currency.value}>{currency.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="edit-cuit" className="block text-sm font-medium text-gray-700">
                      CUIT
                    </label>
                    <input
                      type="text"
                      id="edit-cuit"
                      value={updateForm.cuit || ''}
                      onChange={(e) => setUpdateForm({ ...updateForm, cuit: e.target.value })}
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
                      Actualizar Consorcio
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingConsortium(null)}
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
                      CUIT
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Moneda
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
                  {consortiums.map((consortium) => (
                    <tr key={consortium.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {consortium.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {consortium.cuit || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {consortium.currency}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {consortium.address || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(consortium.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button
                          onClick={() => startEdit(consortium)}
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

            {consortiums.length === 0 && !loading && (
              <div className="text-center py-8">
                <p className="text-gray-500">No se encontraron consorcios.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
