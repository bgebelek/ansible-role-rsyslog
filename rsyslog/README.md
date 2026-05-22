Role Name
=========

This role can be used to create and manage custom [Rsyslog Log or Message pipelines](https://docs.rsyslog.com/doc//concepts/log_pipeline/index.html).

Requirements
------------

Rsyslog must be present on the managed nodes to which the tasks in this role will be executed against. Most Linux distributions have this software installed by default.

Role Variables
--------------

`defaults/main.yml`

| Variable | Description |
|---|---|
| `rsyslog_target_config_path` | Configurations created and managed by this role are located in the directory `/etc/rsyslog.d/` to [avoid interacting with the distribution's default configuration](https://docs.rsyslog.com/doc//getting_started/beginner_tutorials/03-default-config.html#safe-way-to-add-your-rules) `etc/rsyslog.conf`. Thus, this variable identifies the directory to be used by this role for configurations. |
| `rsyslog_target_snippets_path` | Snippets are configuration files located in the directory `/etc/rsyslog.d/snippets/` that contain rule logic written in RainerScript and used by ruleset statements. |

`vars/main.yml`

| Variable | Description |
|---|---|
| `rsyslog_controller_snippets_path` | This directory contains snippets written in Jinja that the control node uses for deployment to managed nodes. Snippets should be created in this directory to be referenced by Ansible project directories. |

Required Variables
------------------

These variables can be set in `group_vars` and `host_vars` directories or inventory files depending upon the desired precedence.

| Variable | Description |
|---|---|
| `rsyslog_config_file` | The configuration file that will contain inputs, rulesets, actions, etc. This will be the file created in the directory `/etc/rsyslog.d`. |
| `input_modules` | [Modules](https://docs.rsyslog.com/doc//configuration/modules/idx_input.html) that are referenced by `input()` objects. Parameters for input modules are supported. |
| `templates` | All [template](https://docs.rsyslog.com/doc//configuration/templates.html) types are supported. These are used to control interaction with Syslog message properties. |
| `actions` | Defines [action objects](https://docs.rsyslog.com/doc//configuration/actions.html) to be used by snippets in `templates/snippets`. |
| `rulesets` | References snippets that contain the body of [ruleset objects](https://docs.rsyslog.com/doc/concepts/multi_ruleset.html#what-is-a-ruleset). |
| `inputs` | Lists [input objects](https://docs.rsyslog.com/doc/configuration/input.html) with support for object parameters. |

Optional Variables
------------------

These variables are similar to required variables in placement but are not required to be assigned.

| Variable | Description |
|---|---|
| `lookup_table` | Creates a [Lookup Table](https://docs.rsyslog.com/doc//configuration/lookup_tables.html). All types can be used. |

Dependencies
------------

This role has no dependencies to other roles in Ansible Galaxy.

Example Playbook
----------------

```yaml
---

- name: Configure Rsyslog
  hosts: linux_servers
  roles:
    - rsyslog
```

Example Variables
-----------------

```yaml
---

rsyslog_config_file: 01-test

input_modules:
  imudp: null
  imtcp: null

lookup_table:
  name: ip_addr-to-action
  nomatch: unknown
  type: string
  table:
    a:
      - 192.168.2.11
      - 192.168.2.12
    b:
      - 192.168.2.13
      - 192.168.2.14

templates:
  raw_message:
    type: list
    statements:
      - property:
          name: rawmsg

actions:
  forward_datagrams_to_self:
    type: omfwd
    target: 127.0.0.1
    port: 514
    protocol: udp
    template: raw_message
  forward_segments_to_self:
    type: omfwd
    target: 127.0.0.1
    port: 514
    protocol: tcp
    template: raw_message

rulesets:
  bifurcateEvents:
    - linux_servers_omfwd_actions

inputs:
  - type: imudp
    port: 8080
    address: "*"
    ruleset: bifurcateEvents
  - type: imtcp
    port: 8080
    address: "*"
    ruleset: bifurcateEvents
```

License
-------

GPL-3.0-only

Author Information
------------------

Please open issues in the remote repository https://github.com/bgebelek/ansible-role-rsyslog/issues for problems encountered while using this role.
