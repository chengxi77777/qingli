import { useEffect, useState } from 'react'
import request from '@/utils/request'
import './Settings.css'

interface ConfigItem {
  id: number
  configKey: string
  configValue: string
  remark: string
}

const CONFIG_GROUPS: Record<string, { title: string; keys: string[] }> = {
  redirect: {
    title: '跳转地址配置',
    keys: ['redirect_url_pc', 'redirect_url_mobile', 'redirect_url_admin'],
  },
  mongodb: {
    title: 'MongoDB 连接配置',
    keys: ['mongodb_host', 'mongodb_port', 'mongodb_database', 'mongodb_username', 'mongodb_password'],
  },
}

export default function Settings() {
  const [configs, setConfigs] = useState<ConfigItem[]>([])
  const [editValues, setEditValues] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState<Record<string, boolean>>({})
  const [saved, setSaved] = useState<Record<string, boolean>>({})
  const [loading, setLoading] = useState(true)
  const [mongoTest, setMongoTest] = useState<{ loading: boolean; result?: string; success?: boolean }>({ loading: false })

  const fetchConfigs = async () => {
    try {
      const data = await request.get('/admin/config/list') as unknown as ConfigItem[]
      setConfigs(data)
      const vals: Record<string, string> = {}
      data.forEach((c: ConfigItem) => { vals[c.configKey] = c.configValue })
      setEditValues(vals)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchConfigs() }, [])

  const handleSave = async (key: string) => {
    setSaving((s) => ({ ...s, [key]: true }))
    try {
      await request.put('/admin/config/update', {
        configKey: key,
        configValue: editValues[key] ?? '',
      })
      setSaved((s) => ({ ...s, [key]: true }))
      setTimeout(() => setSaved((s) => ({ ...s, [key]: false })), 2000)
      // 同步原始值
      setConfigs((prev) =>
        prev.map((c) => c.configKey === key ? { ...c, configValue: editValues[key] ?? '' } : c)
      )
    } catch { /* request 拦截器已处理 */ }
    finally {
      setSaving((s) => ({ ...s, [key]: false }))
    }
  }

  const isModified = (key: string) => {
    const original = configs.find((c) => c.configKey === key)
    return original ? original.configValue !== (editValues[key] ?? '') : false
  }

  const handleTestMongo = async () => {
    setMongoTest({ loading: true })
    try {
      const data = await request.post('/admin/config/test-mongodb') as unknown as { success: boolean; message: string }
      setMongoTest({ loading: false, success: data.success, result: data.message })
    } catch (err: unknown) {
      setMongoTest({ loading: false, success: false, result: err instanceof Error ? err.message : '请求失败' })
    }
  }

  if (loading) return <div className="settings-loading">加载中...</div>

  // 分组外的配置归到"其他"
  const groupedKeys = Object.values(CONFIG_GROUPS).flatMap((g) => g.keys)
  const otherConfigs = configs.filter((c) => !groupedKeys.includes(c.configKey))

  return (
    <div className="settings-page">
      <h2>系统设置</h2>
      {Object.entries(CONFIG_GROUPS).map(([gKey, group]) => (
        <div key={gKey} className="config-group">
          <div className="config-group-title">{group.title}</div>
          {group.keys.map((key) => {
            const item = configs.find((c) => c.configKey === key)
            if (!item) return null
            return (
              <ConfigRow
                key={key}
                item={item}
                value={editValues[key] ?? ''}
                modified={isModified(key)}
                saving={saving[key]}
                savedTip={saved[key]}
                onChange={(v) => setEditValues((s) => ({ ...s, [key]: v }))}
                onSave={() => handleSave(key)}
                isPassword={key === 'mongodb_password'}
              />
            )
          })}
          {gKey === 'mongodb' && (
            <div className="mongo-test-row">
              <button
                className="mongo-test-btn"
                onClick={handleTestMongo}
                disabled={mongoTest.loading}
              >
                {mongoTest.loading ? '测试中...' : '测试连接'}
              </button>
              {mongoTest.result && (
                <span className={`mongo-test-result ${mongoTest.success ? 'success' : 'fail'}`}>
                  {mongoTest.result}
                </span>
              )}
            </div>
          )}
        </div>
      ))}
      {otherConfigs.length > 0 && (
        <div className="config-group">
          <div className="config-group-title">其他配置</div>
          {otherConfigs.map((item) => (
            <ConfigRow
              key={item.configKey}
              item={item}
              value={editValues[item.configKey] ?? ''}
              modified={isModified(item.configKey)}
              saving={saving[item.configKey]}
              savedTip={saved[item.configKey]}
              onChange={(v) => setEditValues((s) => ({ ...s, [item.configKey]: v }))}
              onSave={() => handleSave(item.configKey)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function ConfigRow({ item, value, modified, saving, savedTip, onChange, onSave, isPassword }: {
  item: ConfigItem
  value: string
  modified: boolean
  saving?: boolean
  savedTip?: boolean
  onChange: (v: string) => void
  onSave: () => void
  isPassword?: boolean
}) {
  return (
    <div className="config-row">
      <div className="config-label">
        <div>{item.configKey}</div>
        {item.remark && <div className="config-remark">{item.remark}</div>}
      </div>
      <input
        className={`config-input ${modified ? 'modified' : ''}`}
        type={isPassword ? 'password' : 'text'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="(空)"
      />
      <button
        className="config-save-btn"
        disabled={!modified || saving}
        onClick={onSave}
      >
        {saving ? '保存中' : '保存'}
      </button>
      {savedTip && <span className="config-saved">已保存</span>}
    </div>
  )
}
