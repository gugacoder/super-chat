import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import { api } from '../../lib/api';
import { useToast } from '../../components/admin/Toast';
import { DataTable, Column } from '../../components/admin/DataTable';
import { Modal } from '../../components/admin/Modal';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { DynamicForm, FormField } from '../../components/admin/DynamicForm';
import { COLLECTIONS, CollectionName } from '../../types/collections';

export function CollectionPage() {
  const { collection } = useParams<{ collection: CollectionName }>();
  const { showToast } = useToast();

  const [data, setData] = useState<any[]>([]);
  const [pagination, setPagination] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Modal states
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);

  const collectionMeta = COLLECTIONS.find((c) => c.name === collection);

  // Load data
  const loadData = async () => {
    if (!collection) return;

    setLoading(true);
    try {
      const response = await api.getAll(collection, {
        page: currentPage,
        limit: 50,
        search: searchTerm,
      });

      setData(response.data);
      setPagination(response.pagination);
    } catch (error: any) {
      showToast('error', `Erro ao carregar dados: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [collection, currentPage, searchTerm]);

  // Get columns based on first item
  const columns: Column[] = React.useMemo(() => {
    if (data.length === 0) return [];

    const firstItem = data[0];
    const keys = Object.keys(firstItem).filter((k) => !k.startsWith('_'));

    // Show only first 5 fields for better UX
    return keys.slice(0, 5).map((key) => ({
      key,
      label: key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' '),
      render: (value: any) => {
        if (typeof value === 'object' && value !== null) {
          return JSON.stringify(value).substring(0, 50) + '...';
        }
        return String(value || '-');
      },
    }));
  }, [data]);

  // Get form fields from first item
  const formFields: FormField[] = React.useMemo(() => {
    if (data.length === 0) {
      // Default fields for empty collection
      return [
        { key: 'nome', label: 'Nome', type: 'text', required: true },
        { key: 'email', label: 'Email', type: 'email' },
        { key: 'telefone', label: 'Telefone', type: 'tel' },
      ];
    }

    const firstItem = data[0];
    const keys = Object.keys(firstItem).filter(
      (k) => !k.startsWith('_') && typeof firstItem[k] !== 'object'
    );

    return keys.slice(0, 10).map((key) => ({
      key,
      label: key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' '),
      type: key.includes('email') ? 'email' : key.includes('telefone') ? 'tel' : 'text',
      required: ['nome', 'email', 'telefone'].includes(key),
    }));
  }, [data]);

  // CRUD handlers
  const handleCreate = async (formData: any) => {
    if (!collection) return;

    setIsSaving(true);
    try {
      await api.create(collection, formData);
      showToast('success', 'Registro criado com sucesso!');
      setIsCreateModalOpen(false);
      loadData();
    } catch (error: any) {
      showToast('error', `Erro ao criar: ${error.message}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = async (formData: any) => {
    if (!collection || !selectedItem) return;

    setIsSaving(true);
    try {
      await api.update(collection, selectedItem._id, formData);
      showToast('success', 'Registro atualizado com sucesso!');
      setIsEditModalOpen(false);
      setSelectedItem(null);
      loadData();
    } catch (error: any) {
      showToast('error', `Erro ao atualizar: ${error.message}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!collection || !selectedItem) return;

    try {
      await api.delete(collection, selectedItem._id);
      showToast('success', 'Registro deletado com sucesso!');
      setSelectedItem(null);
      loadData();
    } catch (error: any) {
      showToast('error', `Erro ao deletar: ${error.message}`);
    }
  };

  const openEditModal = (item: any) => {
    setSelectedItem(item);
    setIsEditModalOpen(true);
  };

  const openDeleteDialog = (item: any) => {
    setSelectedItem(item);
    setIsDeleteDialogOpen(true);
  };

  if (!collectionMeta) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-500">Collection não encontrada</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100">{collectionMeta.label}</h1>
        <p className="text-gray-600 dark:text-slate-400 mt-1">{collectionMeta.description}</p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-slate-500" />
            <input
              type="text"
              placeholder="Buscar..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-slate-100 dark:placeholder-slate-400"
            />
          </div>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Novo
        </button>
      </div>

      {/* Data Table */}
      <DataTable
        data={data}
        columns={columns}
        onEdit={openEditModal}
        onDelete={openDeleteDialog}
        pagination={pagination}
        onPageChange={setCurrentPage}
        loading={loading}
      />

      {/* Create Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title={`Novo ${collectionMeta.label}`}
        size="lg"
      >
        <DynamicForm
          fields={formFields}
          onSubmit={handleCreate}
          onCancel={() => setIsCreateModalOpen(false)}
          isLoading={isSaving}
        />
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedItem(null);
        }}
        title={`Editar ${collectionMeta.label}`}
        size="lg"
      >
        <DynamicForm
          data={selectedItem}
          fields={formFields}
          onSubmit={handleEdit}
          onCancel={() => {
            setIsEditModalOpen(false);
            setSelectedItem(null);
          }}
          isLoading={isSaving}
        />
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => {
          setIsDeleteDialogOpen(false);
          setSelectedItem(null);
        }}
        onConfirm={handleDelete}
        title="Confirmar exclusão"
        message={`Tem certeza que deseja deletar este registro? Esta ação não pode ser desfeita.`}
        confirmText="Deletar"
        cancelText="Cancelar"
        variant="danger"
      />
    </div>
  );
}
